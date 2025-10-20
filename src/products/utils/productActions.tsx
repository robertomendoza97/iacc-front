import { DetailCell } from "@/src/components";
import { GENERAL_LABELS, PATHS } from "@/src/utils";

export const productActionsFunction = (value: string | number) => {
  return (
    <DetailCell
      id={value}
      options={[
        {
          icon: "details",
          path: PATHS.PRODUCTS.DETAILS,
          tooltip: GENERAL_LABELS.ACTIONS.SEE_DETAILS
        },
        {
          icon: "update",
          path: PATHS.PRODUCTS.UPDATE,
          tooltip: GENERAL_LABELS.ACTIONS.UPDATE
        }
      ]}
    />
  );
};
