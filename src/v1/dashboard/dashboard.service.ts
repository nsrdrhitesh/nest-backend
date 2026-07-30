// dashboard.service.ts
import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async getPlatformStats(platformId: number) {
    const queryRunner = this.dataSource.createQueryRunner();
    try {
      // 1. Total Members
      const totalMembers = await queryRunner.query(
        `SELECT COUNT(DISTINCT member_id) as count 
         FROM tbl_member_admin_actions 
         WHERE platform_id = ? AND is_deleted = 0`, [platformId]
      ).then(r => r[0].count);

      // 2. Active Members (active plan, not expired)
      const activeMembers = await queryRunner.query(
        `SELECT COUNT(DISTINCT a.member_id) as count
         FROM tbl_member_admin_actions a
         JOIN tbl_member_purchased_plans p ON a.member_id = p.member_id
         WHERE a.platform_id = ? AND p.status = 'active' AND p.end_date >= NOW() AND a.is_deleted = 0`,
        [platformId]
      ).then(r => r[0].count);

      // 3. Pending Verifications
      const pendingCaste = await queryRunner.query(
        `SELECT COUNT(*) as count FROM tbl_member_admin_actions 
         WHERE platform_id = ? AND caste_verification_status = 'submitted' 
         AND caste_verification_verified_at IS NULL 
         AND caste_verification_rejected_at IS NULL AND is_deleted = 0`,
        [platformId]
      ).then(r => r[0].count);

      const pendingDocument = await queryRunner.query(
        `SELECT COUNT(*) as count FROM tbl_member_admin_actions 
         WHERE platform_id = ? AND document_verification_status = 'submitted' 
         AND document_verification_verified_at IS NULL 
         AND document_verification_rejected_at IS NULL AND is_deleted = 0`,
        [platformId]
      ).then(r => r[0].count);

      // 4. Revenue (This Month & Total)
      const revenueThisMonth = await queryRunner.query(
        `SELECT COALESCE(SUM(p.final_amount), 0) as sum
         FROM tbl_payments p
         JOIN tbl_member_admin_actions a ON a.member_id = p.member_id AND a.platform_id = ?
         WHERE p.status = 'paid' AND MONTH(p.created_at) = MONTH(NOW()) AND YEAR(p.created_at) = YEAR(NOW())`,
        [platformId]
      ).then(r => r[0].sum);

      const totalRevenue = await queryRunner.query(
        `SELECT COALESCE(SUM(p.final_amount), 0) as sum
         FROM tbl_payments p
         JOIN tbl_member_admin_actions a ON a.member_id = p.member_id AND a.platform_id = ?
         WHERE p.status = 'paid'`,
        [platformId]
      ).then(r => r[0].sum);

      // 5. Blocked Members
      const blockedMembers = await queryRunner.query(
        `SELECT COUNT(*) as count FROM tbl_member_admin_actions 
         WHERE platform_id = ? AND is_blocked = 1 AND is_deleted = 0`,
        [platformId]
      ).then(r => r[0].count);

      // 6. New This Month
      const newThisMonth = await queryRunner.query(
        `SELECT COUNT(*) as count FROM tbl_member_admin_actions 
         WHERE platform_id = ? AND is_deleted = 0 
         AND MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())`,
        [platformId]
      ).then(r => r[0].count);

      // 7. Registrations per Month (last 6 months)
      const registrationsByMonth = await queryRunner.query(
        `SELECT DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count
         FROM tbl_member_admin_actions
         WHERE platform_id = ? AND is_deleted = 0
           AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
         GROUP BY month
         ORDER BY month ASC`,
        [platformId]
      );

      // 8. Recent Members (last 10)
      const recentMembers = await queryRunner.query(
        `SELECT a.member_id, 
                CONCAT(m.first_name, ' ', m.middle_name, ' ', m.last_name) as name,
                m.email, m.profile_for, 
                (SELECT image FROM tbl_member_photos WHERE member_id = a.member_id AND type = 1 LIMIT 1) as photo,
                a.current_plan_name as plan, a.created_at as joined_at,
                CASE WHEN a.is_blocked = 1 THEN 'blocked' 
                     WHEN EXISTS (SELECT 1 FROM tbl_member_purchased_plans p WHERE p.member_id = a.member_id AND p.status='active' AND p.end_date >= NOW()) THEN 'active'
                     ELSE 'inactive' END as status
         FROM tbl_member_admin_actions a
         JOIN tbl_member m ON m.id = a.member_id
         WHERE a.platform_id = ? AND a.is_deleted = 0
         ORDER BY a.created_at DESC
         LIMIT 10`,
        [platformId]
      );

      // 9. Plan Distribution
      const planDistribution = await queryRunner.query(
        `SELECT IFNULL(p.plan_name, 'Free') as plan, COUNT(*) as count
         FROM tbl_member_admin_actions a
         LEFT JOIN tbl_member_purchased_plans p ON a.member_id = p.member_id AND p.status = 'active' AND p.end_date >= NOW()
         WHERE a.platform_id = ? AND a.is_deleted = 0
         GROUP BY plan`,
        [platformId]
      );

      return {
        totalMembers,
        activeMembers,
        pendingCaste,
        pendingDocument,
        pendingVerifications: pendingCaste + pendingDocument,
        revenueThisMonth: Number(revenueThisMonth).toFixed(2),
        totalRevenue: Number(totalRevenue).toFixed(2),
        blockedMembers,
        newThisMonth,
        registrationsByMonth,
        recentMembers,
        planDistribution: planDistribution.reduce((acc, row) => {
          acc[row.plan] = row.count;
          return acc;
        }, {})
      };
    } finally {
      await queryRunner.release();
    }
  }
}