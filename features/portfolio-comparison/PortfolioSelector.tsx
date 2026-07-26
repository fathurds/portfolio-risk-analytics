import AppSelect from "@/components/common/AppSelect";

function PortfolioSelector({ title }: { title: string }) {
  return (
    <div className="bg-white border rounded-2xl p-6">
      <label className="text-sm">{title}</label>
      <AppSelect
        options={[
          {
            label: "Growth Portfolio",
            value: "Growth Portfolio",
          },
          {
            label: "Dividend Portfolio",
            value: "Dividend Portfolio",
          },
        ]}
      />
    </div>
  );
}

export default PortfolioSelector;
