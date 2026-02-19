import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, ShoppingBag } from "lucide-react";

export const RedeemCard = () => {
  const cardOptions = [
    {
      name: "Gift Card",
      icon: CreditCard,
      iconBg: "#0D50D8",
    },
    {
      name: "Marketplace",
      icon: ShoppingBag,
      iconBg: "#FFB020",
    },
  ];

  return (
    <Card
      className="rounded-2xl border-0 gap-3 p-4"
      style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
    >
      <CardHeader className="gap-0 p-0">
        <CardTitle className="text-lg font-semibold text-[#072A72]">
          Redeem Your Points
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-row gap-3 p-0">
        {cardOptions.map((option) => (
          <Button
            disabled={true}
            variant="ghost"
            className="flex h-24 w-full flex-1 flex-col items-center gap-3 rounded-2xl bg-[#F9FAFB]"
            key={option.name}
          >
            <span
              className="flex size-12 items-center justify-center rounded-[35%] text-white"
              style={{ backgroundColor: option.iconBg }}
            >
              <option.icon className="size-6" strokeWidth={2} />
            </span>
            <span className="text-sm font-semibold text-[#072A72]">
              {option.name}
            </span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
};
