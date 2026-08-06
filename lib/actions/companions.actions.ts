'use server';

import { createSupabaseClinet } from "../supabase"; 
import { auth } from '@clerk/nextjs/server';

export const createCompanion = async (FormData: CreateCompanion) => {
  const { userId: author } = await auth();
  
 
  const supabase = createSupabaseClinet(); 

  const { data, error } = await supabase
   
    .from('companions') 
    .insert({ ...FormData, author })
    .select();

  if (error || !data) throw new Error(error?.message || 'failed to create a companion');

  return data[0];
};
