import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AdminLayout from '@/layouts/app/admin-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Edit, Plus, Trash2, Users } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
    },
    {
        title: 'Judges',
        href: '/admin/judges',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    municipality: string;
    roles: string[];
    is_admin: boolean;
    is_judge: boolean;
    is_guest: boolean;
}

interface Judge {
    id: number;
    name: string;
    email: string;
    municipality: string;
    assigned_themes_count: number;
    assigned_themes: Array<{
        id: number;
        name: string;
        category: {
            name: string;
        };
    }>;
    is_active: boolean;
}

interface Theme {
    id: number;
    name: string;
    category: {
        id: number;
        name: string;
    };
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    judges: Judge[];
    themes: Theme[];
    [key: string]: any;
}

export default function AdminJudges() {
    const { auth, judges, themes } = usePage<PageProps>().props;
    const user = auth.user;
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [editingJudge, setEditingJudge] = useState<Judge | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        email: '',
        municipality: '',
        phone: '',
        password: '',
        theme_ids: [] as string[],
        is_active: true as boolean,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingJudge) {
            put(`/admin/judges/${editingJudge.id}`, {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    setEditingJudge(null);
                    reset();
                },
            });
        } else {
            post('/admin/judges', {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (judge: Judge) => {
        setEditingJudge(judge);
        setData({
            name: judge.name,
            email: judge.email,
            municipality: judge.municipality,
            phone: '',
            password: '',
            theme_ids: judge.assigned_themes.map((theme) => theme.id.toString()),
            is_active: judge.is_active,
        });
        setIsAddDialogOpen(true);
    };

    const handleDelete = (judgeId: number) => {
        if (confirm('Are you sure you want to delete this judge?')) {
            router.delete(`/admin/judges/${judgeId}`);
        }
    };

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Judges" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Manage Judges</h1>
                        <p className="text-muted-foreground">Assign judges to themes and manage assignments</p>
                    </div>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Judge
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Judges</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{judges.length}</div>
                            <p className="text-xs text-muted-foreground">All judges</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Judges</CardTitle>
                            <Badge variant="default" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{judges.filter((j) => j.is_active).length}</div>
                            <p className="text-xs text-muted-foreground">Currently active</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Assigned Judges</CardTitle>
                            <Badge variant="outline" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{judges.filter((j) => j.assigned_themes_count > 0).length}</div>
                            <p className="text-xs text-muted-foreground">With theme assignments</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
                            <Badge variant="secondary" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{judges.reduce((sum, judge) => sum + judge.assigned_themes_count, 0)}</div>
                            <p className="text-xs text-muted-foreground">Theme assignments</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Judges Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Judges</CardTitle>
                        <CardDescription>Manage all judges and their theme assignments</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-2 text-left">Name</th>
                                        <th className="p-2 text-left">Email</th>
                                        <th className="p-2 text-left">Municipality</th>
                                        <th className="p-2 text-left">Assigned Themes</th>
                                        <th className="p-2 text-left">Status</th>
                                        <th className="p-2 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {judges.map((judge) => (
                                        <tr key={judge.id} className="border-b hover:bg-muted/50">
                                            <td className="p-2">
                                                <div className="font-medium">{judge.name}</div>
                                            </td>
                                            <td className="p-2">
                                                <div className="text-sm">{judge.email}</div>
                                            </td>
                                            <td className="p-2">
                                                <div className="max-w-xs truncate" title={judge.municipality}>
                                                    {judge.municipality}
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <div className="space-y-1">
                                                    {judge.assigned_themes.map((theme) => (
                                                        <Badge key={theme.id} variant="outline" className="mr-1">
                                                            {theme.name} ({theme.category.name})
                                                        </Badge>
                                                    ))}
                                                    {judge.assigned_themes_count === 0 && (
                                                        <span className="text-sm text-muted-foreground">No assignments</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant={judge.is_active ? 'default' : 'secondary'}>
                                                    {judge.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="p-2">
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" onClick={() => handleEdit(judge)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => handleDelete(judge.id)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Add/Edit Dialog */}
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>{editingJudge ? 'Edit Judge' : 'Add New Judge'}</DialogTitle>
                            <DialogDescription>
                                {editingJudge ? 'Update judge information and theme assignments.' : 'Add a new judge and assign them to themes.'}
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="name">Judge Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Enter judge name"
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="email">Email *</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Enter judge email"
                                    />
                                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="municipality">Municipality *</Label>
                                    <Input
                                        id="municipality"
                                        value={data.municipality}
                                        onChange={(e) => setData('municipality', e.target.value)}
                                        placeholder="Enter municipality"
                                    />
                                    {errors.municipality && <p className="text-sm text-destructive">{errors.municipality}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="Enter phone number"
                                    />
                                    {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                                </div>
                            </div>

                            {!editingJudge && (
                                <div>
                                    <Label htmlFor="password">Password *</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Enter password"
                                    />
                                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                                </div>
                            )}

                            <div>
                                <Label htmlFor="theme_ids">Assigned Themes</Label>
                                <Select
                                    value=""
                                    onValueChange={(value) => {
                                        if (value && !data.theme_ids.includes(value)) {
                                            setData('theme_ids', [...data.theme_ids, value]);
                                        }
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select themes to assign" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {themes?.map((theme) => (
                                            <SelectItem key={theme.id} value={theme.id.toString()}>
                                                {theme.name} ({theme.category.name})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <div className="mt-2 space-y-1">
                                    {data.theme_ids.map((themeId) => {
                                        const theme = themes?.find((t) => t.id.toString() === themeId);
                                        return (
                                            <Badge
                                                key={themeId}
                                                variant="secondary"
                                                className="mr-1"
                                                onClick={() =>
                                                    setData(
                                                        'theme_ids',
                                                        data.theme_ids.filter((id) => id !== themeId),
                                                    )
                                                }
                                            >
                                                {theme?.name} ({theme?.category.name}) ×
                                            </Badge>
                                        );
                                    })}
                                </div>
                                {errors.theme_ids && <p className="text-sm text-destructive">{errors.theme_ids}</p>}
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded"
                                />
                                <Label htmlFor="is_active">Active Judge</Label>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setIsAddDialogOpen(false);
                                        setEditingJudge(null);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {editingJudge ? 'Update Judge' : 'Add Judge'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}
