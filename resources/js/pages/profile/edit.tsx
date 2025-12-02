import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Profile',
        href: '/profile',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    institution: string;
    phone: string;
    roles: string[];
    is_admin: boolean;
    is_judge: boolean;
    is_guest: boolean;
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    mustVerifyEmail: boolean;
    status: string;
    [key: string]: any;
}

export default function ProfileEdit({ auth, mustVerifyEmail, status }: PageProps) {
    const { data, setData, patch, errors, processing } = useForm({
        name: auth.user?.name || '',
        email: auth.user?.email || '',
        institution: auth.user?.institution || '',
        phone: auth.user?.phone || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch('/profile');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Profile Settings</h1>
                        <p className="text-muted-foreground">Manage your account settings and profile information</p>
                    </div>
                    <Button asChild variant="outline">
                        <a href="/dashboard">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Dashboard
                        </a>
                    </Button>
                </div>

                {/* Profile Form */}
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Information</CardTitle>
                        <CardDescription>Update your account's profile information and email address.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={cn(errors.name && 'border-red-500')}
                                        aria-invalid={!!errors.name}
                                    />
                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className={cn(errors.email && 'border-red-500')}
                                        aria-invalid={!!errors.email}
                                    />
                                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="institution">Institution</Label>
                                    <Input
                                        id="institution"
                                        type="text"
                                        value={data.institution}
                                        onChange={(e) => setData('institution', e.target.value)}
                                        className={cn(errors.institution && 'border-red-500')}
                                        aria-invalid={!!errors.institution}
                                    />
                                    {errors.institution && <p className="text-sm text-red-500">{errors.institution}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className={cn(errors.phone && 'border-red-500')}
                                        aria-invalid={!!errors.phone}
                                    />
                                    {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </Button>
                                {status && <p className="text-sm text-green-600">Profile updated successfully!</p>}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Account Information */}
                <Card>
                    <CardHeader>
                        <CardTitle>Account Information</CardTitle>
                        <CardDescription>Your account details and role information.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <Label className="text-sm font-medium">User ID</Label>
                                    <p className="text-sm text-muted-foreground">{auth.user?.id}</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Roles</Label>
                                    <p className="text-sm text-muted-foreground">{auth.user?.roles.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
