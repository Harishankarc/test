
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirebase } from '@/firebase';
import { Loader2, User, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProfileEditForm } from '@/components/profile/profile-edit-form';
import { getUserRole } from '@/lib/auth';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/components/i18n/i18n-provider';


export default function ProfilePage() {
    const { user, isUserLoading } = useFirebase();
    const [role, setRole] = React.useState<string | null>(null);
    const {t} = useI18n();

    React.useEffect(() => {
        const fetchRole = async () => {
            const userRole = await getUserRole();
            if (userRole) {
                // @ts-ignore
                const roleName = t[`${userRole}_name`] || 'User';
                setRole(roleName);
            }
        };
        fetchRole();
    }, [t]);

    if (isUserLoading || !role) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex items-center justify-center h-full">
                <p>User not found. Please log in.</p>
            </div>
        );
    }
    
    const userInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email ? user.email.charAt(0).toUpperCase() : 'U';

    return (
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="h-6 w-6" />
                        My Profile
                    </CardTitle>
                    <CardDescription>View and edit your personal information.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <Avatar className="h-24 w-24 border-2 border-primary">
                            <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                            <AvatarFallback className="text-3xl">{userInitial}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1 text-center sm:text-left">
                            <h2 className="text-2xl font-bold">{user.displayName || 'Anonymous User'}</h2>
                            <p className="text-muted-foreground">{user.email}</p>
                            {role && (
                                <Badge variant="outline" className="mt-2 inline-flex items-center gap-1">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    {role}
                                </Badge>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Edit Details</CardTitle>
                    <CardDescription>Update your display name and profile picture.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ProfileEditForm currentUser={user} />
                </CardContent>
            </Card>
        </div>
    );
}
