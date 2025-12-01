'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { educationCards, EducationCardData } from '@/lib/education-data';
import { BookOpen, CheckCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

function EducationInfoCard({ card }: { card: EducationCardData }) {
    const Icon = card.icon;
    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{card.title}</CardTitle>
                        <CardDescription>{card.purpose}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                    {card.points.map((point, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-green-600" />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
                <Separator />
                <div className="mt-4 bg-blue-50 border border-blue-200 text-blue-800 rounded-lg p-3 text-sm">
                    <p><span className="font-bold">Tip:</span> {card.tip}</p>
                </div>
            </CardContent>
        </Card>
    );
}

export default function EducationPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Education Center
          </CardTitle>
          <CardDescription>
            Learn about water conservation, community hygiene, and how to use the app effectively.
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {educationCards.map((card) => (
          <EducationInfoCard key={card.title} card={card} />
        ))}
      </div>
    </div>
  );
}
