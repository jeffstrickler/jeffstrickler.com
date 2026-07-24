import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "work_page" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "work_page" ADD CONSTRAINT "work_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "work_page_hero_image_idx" ON "work_page" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "work_page" DROP CONSTRAINT "work_page_hero_image_id_media_id_fk";
  
  DROP INDEX "work_page_hero_image_idx";
  ALTER TABLE "work_page" DROP COLUMN "hero_image_id";`)
}
