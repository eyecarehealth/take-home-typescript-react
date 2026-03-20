import { useOptimizeAssignment } from "@/services";
import { OptimizeAssignmentResponse } from "@/services/reports";
import { useState } from "react";
import { OptimizeView } from "./OptimizeView";
import { Stack } from "@mui/material";

export const OptimizeContainer = () => {
  const [result, setResult] = useState<OptimizeAssignmentResponse | null>(null);

  const { mutateAsync, isPending } = useOptimizeAssignment();

  const handleOptimize = async () => {
    const response = await mutateAsync();
    setResult(response);
  };

  return (
    <Stack>
      <OptimizeView
        onOptimize={handleOptimize}
        loading={isPending}
        result={result}
      />
    </Stack>
  );
};
