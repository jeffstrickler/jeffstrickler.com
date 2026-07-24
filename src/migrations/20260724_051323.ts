import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "community_page_groups" ADD COLUMN "description" varchar;
  ALTER TABLE "community_page_groups" ADD COLUMN "link_label" varchar;
  ALTER TABLE "community_page_groups" ADD COLUMN "link_url" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "community_page_groups" DROP COLUMN "description";
  ALTER TABLE "community_page_groups" DROP COLUMN "link_label";
  ALTER TABLE "community_page_groups" DROP COLUMN "link_url";`)
}
