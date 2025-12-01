'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqData = [
  {
    question: 'How is our water quality measured?',
    answer: 'Water quality is tested regularly using Field Test Kits (FTKs) as per Jal Jeevan Mission guidelines. Parameters like pH, turbidity, chlorine, and hardness are checked to ensure the water is safe for drinking.',
  },
  {
    question: 'What happens when I report a leakage?',
    answer: 'When you report a leak, the Gram Panchayat is notified. They assign it to an operator who visits the site, assesses the damage, and carries out the repair. You can track the status of your reported issue in the "Issues" section of the app.',
  },
  {
    question: 'When is the water pump operated?',
    answer: 'The pump is usually operated twice a day, once in the morning and once in the evening, to fill the overhead tanks. The exact timings can vary based on electricity availability and water demand.',
  },
  {
    question: 'How do I check the status of an issue I reported?',
    answer: 'Go to the "Issues" section from the main menu. You will see a list of all the issues you have reported with their current status, such as "Pending," "In-Progress," or "Resolved."',
  },
  {
    question: 'Why is there no water supply today?',
    answer: 'Unexpected shutdowns can happen due to pump failure, pipeline damage, or electricity issues. Please check the "Community Updates" section for any announcements from the Gram Panchayat regarding supply interruptions.',
  },
];

export default function FAQPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Frequently Asked Questions (FAQ)</CardTitle>
        <CardDescription>Find answers to common questions about your water supply.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {faqData.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4 bg-muted/50">
              <AccordionTrigger className="text-left hover:no-underline">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
