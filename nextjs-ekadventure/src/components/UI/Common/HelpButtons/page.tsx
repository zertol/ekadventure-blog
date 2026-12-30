import { useTranslations } from "next-intl";
import PrimaryLink from "../PrimaryLink/page";

const HelpButtonLinks: React.FC<{
  outsideLocale?: boolean;
  labels: { home: string; blog: string; contact: string };
}> = ({ outsideLocale, labels }) => (
  <div className="flex gap-4 mb-6 justify-center">
    <PrimaryLink
      href="/"
      text={`📍 ${labels.home}`}
      className="font-ps py-0 font-bold text-[14px] md:text-[18px]"
      outsideLocale={outsideLocale}
    />
    <PrimaryLink
      href="/blog"
      text={`🥾 ${labels.blog}`}
      className="font-ps py-0 font-bold text-[14px] md:text-[18px]"
      outsideLocale={outsideLocale}
    />
    <PrimaryLink
      href="/contact"
      text={`📞 ${labels.contact}`}
      className="font-ps py-0 font-bold text-[14px] md:text-[18px]"
      outsideLocale={outsideLocale}
    />
  </div>
);

const LocalizedHelpButtons = () => {
  const tUI = useTranslations("UI");

  return (
    <HelpButtonLinks
      labels={{
        home: tUI("helpButtonHome"),
        blog: tUI("helpButtonBlog"),
        contact: tUI("helpButtonContact"),
      }}
    />
  );
};

const HelpButtons: React.FC<{ outsideLocale?: boolean }> = ({
  outsideLocale,
}) => {
  if (outsideLocale) {
    return (
      <HelpButtonLinks
        outsideLocale
        labels={{ home: "Trailhead", blog: "Adventures", contact: "Get Help" }}
      />
    );
  }

  return <LocalizedHelpButtons />;
};

export default HelpButtons;
