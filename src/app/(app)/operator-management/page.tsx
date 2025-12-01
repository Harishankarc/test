'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Search } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { operatorData, Operator } from '@/lib/operator-data';
import { OperatorCard } from '@/components/dashboard/operator-card';

export default function OperatorManagementPage() {
    const [operators, setOperators] = React.useState<Operator[]>(operatorData);
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredOperators = operators.filter(op => 
        op.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        op.assignedVillage.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Operator Management</CardTitle>
                        <CardDescription>Add, view, and manage operators in your Gram Panchayat.</CardDescription>
                    </div>
                     <Link href="/operator-management/edit/new">
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Operator
                        </Button>
                    </Link>
                </CardHeader>
                <CardContent>
                    <div className="relative mb-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by name or village..." 
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
                {filteredOperators.map(operator => (
                    <OperatorCard key={operator.id} operator={operator} />
                ))}
            </div>

            {filteredOperators.length === 0 && (
                <div className="text-center text-muted-foreground mt-8">
                    <p>No operators found for "{searchTerm}".</p>
                </div>
            )}
        </div>
    );
}
