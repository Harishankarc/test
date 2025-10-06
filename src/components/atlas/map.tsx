'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

export function Map() {
    return (
        <Card className="h-full w-full flex items-center justify-center bg-muted">
            <CardContent className="text-center">
                <p className="text-lg font-medium text-muted-foreground">Map Feature Unavailable</p>
                <p className="text-sm text-muted-foreground">This feature has been temporarily disabled.</p>
            </CardContent>
        </Card>
    );
}
