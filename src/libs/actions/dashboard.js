"use server";
import supabase from "../../supabase/client";

//ALTER ROLE authenticator SET pgrst.db_aggregates_enabled = 'true';
//NOTIFY pgrst, 'reload config';
export const getSalesDeals = async () => {
  const reponse = await supabase.from("sales_deals").select(
    `
    value.sum(),
    ...user_profiles!inner(
      name
    )
    `
  );
  return reponse;
};
