// backend/src/utils/supabase.ts
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import config from "../config";
import { BadRequestError } from "./errors";

let supabase: SupabaseClient;

export const getSupabaseClient = (): SupabaseClient => {
  if (!supabase) {
    const supabaseUrl = config.SUPABASE_URL;
    const supabaseKey = config.SUPABASE_KEY; // Use anon public key for most operations
    supabase = createClient(supabaseUrl, supabaseKey);
  }
  return supabase;
};

// Helper for generating signed upload URLs
export const getSignedUploadUrl = async (
  userId: number,
  companyId: number,
  fileName: string,
  contentType: string
): Promise<{ signedUrl: string; publicUrl: string; filePath: string }> => {
  const supabaseClient = getSupabaseClient();
  const bucketName = config.SUPABASE_BUCKET_NAME; // e.g., 'company-images'
  const folderPath = `${companyId}`; // e.g., '123'
  const filePath = `${folderPath}/${fileName}`; // e.g., '123/logo.png'

  // Supabase's `createSignedUploadUrl` is for direct browser uploads.
  // For backend-generated signed URLs for client-side PUT, you might use
  // `createSignedUrl` for reading, but for uploads you typically rely on RLS.
  // If you want to use the backend to pre-sign a *upload* URL:

  const { data, error } = await supabaseClient.storage
    .from(bucketName)
    .createSignedUploadUrl(filePath, {
      upsert: true, // Allow overwriting if file exists
      // You can add `x-upsert: true` header on client PUT request
      // and ensure the policy allows UPDATE on existing files
    });

  if (error) {
    console.error("Error generating signed upload URL:", error);
    throw new BadRequestError(
      `Failed to generate upload URL: ${error.message}`
    );
  }

  const publicUrl = supabaseClient.storage
    .from(bucketName)
    .getPublicUrl(filePath).data.publicUrl;

  return { signedUrl: data.signedUrl, publicUrl, filePath };
};

// Helper for deleting files
export const deleteFile = async (filePath: string): Promise<void> => {
  const supabaseClient = getSupabaseClient();
  const bucketName = config.SUPABASE_BUCKET_NAME;

  const { error } = await supabaseClient.storage
    .from(bucketName)
    .remove([filePath]);

  if (error) {
    console.error("Error deleting file:", error);
    throw new BadRequestError(`Failed to delete file: ${error.message}`);
  }
};
