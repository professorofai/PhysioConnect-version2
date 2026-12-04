GRANT UPDATE, DELETE ON public.bookings TO authenticated;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'bookings' AND policyname = 'Patients can update own bookings'
  ) THEN
    CREATE POLICY "Patients can update own bookings" ON public.bookings 
      FOR UPDATE TO authenticated 
      USING (auth.uid() = user_id) 
      WITH CHECK (auth.uid() = user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'bookings' AND policyname = 'Patients can delete own bookings'
  ) THEN
    CREATE POLICY "Patients can delete own bookings" ON public.bookings 
      FOR DELETE TO authenticated 
      USING (auth.uid() = user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Patients can delete own reports'
  ) THEN
    CREATE POLICY "Patients can delete own reports" ON storage.objects
      FOR DELETE TO authenticated
      USING (bucket_id = 'patient-reports' AND (storage.foldername(name))[1] = auth.uid()::text);
  END IF;
END $$;

REVOKE ALL ON public.profiles FROM anon;
REVOKE ALL ON public.assessment_submissions FROM anon;
REVOKE ALL ON public.bookings FROM anon;

