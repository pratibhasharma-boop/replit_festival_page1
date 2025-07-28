import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "Are donations made during festivals eligible for tax benefits?",
    answer: "Yes! All donations made through our platform are eligible for 80G tax deductions under the Income Tax Act. You'll receive official receipts for all donations that can be used while filing your tax returns."
  },
  {
    question: "Which festivals are considered most auspicious for donations?",
    answer: "According to Hindu scriptures, Akshaya Tritiya is considered the most powerful day for donations as returns are believed to be eternal. Diwali, Eid ul-Fitr, Guru Nanak Jayanti, and Buddha Purnima are also highly auspicious for charitable giving across different faiths."
  },
  {
    question: "How do I know my donation reaches the right people?",
    answer: "We maintain complete transparency through regular impact reports, photos, and updates from our ground partners. You'll receive email updates showing exactly how your donation was used and whom it helped."
  },
  {
    question: "Can I donate on behalf of deceased family members during Ekadashi?",
    answer: "Absolutely! Many donors make contributions in memory of deceased family members during Ekadashi and other auspicious days. This practice, known as \"Pitra Paksha Daan,\" is believed to bring peace to departed souls and blessings to the family."
  },
  {
    question: "What types of causes can I support during festivals?",
    answer: "Our platform offers diverse causes including food distribution (Annadaan), elderly care, child education, medical support, and disaster relief. Each festival season, we highlight causes that align with the spiritual significance of that particular celebration."
  },
  {
    question: "Is there a minimum donation amount for festival giving?",
    answer: "No minimum amount required! We believe every contribution, no matter how small, carries the same spiritual significance. You can donate as little as ₹10 or as much as you wish. The intention behind giving matters more than the amount."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-neutral">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about donating during Indian festivals
          </p>
        </div>

        <div className="space-y-6">
          {faqData.map((faq, index) => (
            <Card key={index} className="shadow-sm">
              <CardContent className="p-6">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-secondary pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </div>
                {openIndex === index && (
                  <div className="mt-4 text-gray-600">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}