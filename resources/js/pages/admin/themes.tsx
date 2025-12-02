import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AdminLayout from '@/layouts/app/admin-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Edit, FileText, Plus, Printer, Trash2 } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
    },
    {
        title: 'Themes',
        href: '/admin/themes',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    institution: string;
    roles: string[];
    is_admin: boolean;
    is_judge: boolean;
    is_guest: boolean;
}

interface Theme {
    id: number;
    name: string;
    description: string;
    category: {
        id: number;
        name: string;
    };
    presentations_count: number;
    assigned_judges_count: number;
    is_active: boolean;
}

interface Category {
    id: number;
    name: string;
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    themes: Theme[];
    categories: Category[];
    [key: string]: any;
}

export default function AdminThemes() {
    const { auth, themes, categories } = usePage<PageProps>().props;
    const user = auth.user;
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [editingTheme, setEditingTheme] = useState<Theme | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        description: '',
        category_id: '',
        is_active: true as boolean,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingTheme) {
            put(`/admin/themes/${editingTheme.id}`, {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    setEditingTheme(null);
                    reset();
                },
            });
        } else {
            post('/admin/themes', {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (theme: Theme) => {
        setEditingTheme(theme);
        setData({
            name: theme.name,
            description: theme.description,
            category_id: theme.category.id.toString(),
            is_active: theme.is_active,
        });
        setIsAddDialogOpen(true);
    };

    const handleDelete = (themeId: number) => {
        if (confirm('Are you sure you want to delete this theme?')) {
            router.delete(`/admin/themes/${themeId}`);
        }
    };

    const handlePrintReport = async (themeId: number) => {
        try {
            const response = await axios.get(`/admin/themes/${themeId}/print-report`, {
                responseType: 'blob',
            });

            // Create a blob URL and open in new tab
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');

            // Clean up the blob URL after a delay to ensure the PDF loads
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error opening PDF:', error);
            alert('Failed to open PDF report');
        }
    };

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Themes" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Manage Themes</h1>
                        <p className="text-muted-foreground">Create and manage presentation themes</p>
                    </div>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Theme
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Themes</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themes.length}</div>
                            <p className="text-xs text-muted-foreground">All themes</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Themes</CardTitle>
                            <Badge variant="default" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themes.filter((t) => t.is_active).length}</div>
                            <p className="text-xs text-muted-foreground">Currently active</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themes.reduce((sum, theme) => sum + theme.presentations_count, 0)}</div>
                            <p className="text-xs text-muted-foreground">Across all themes</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Assigned Judges</CardTitle>
                            <Badge variant="outline" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themes.reduce((sum, theme) => sum + theme.assigned_judges_count, 0)}</div>
                            <p className="text-xs text-muted-foreground">Total assignments</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Themes Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Themes</CardTitle>
                        <CardDescription>Manage all presentation themes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-2 text-left">Name</th>
                                        <th className="p-2 text-left">Category</th>
                                        <th className="p-2 text-left">Description</th>
                                        <th className="p-2 text-left">Presentations</th>
                                        <th className="p-2 text-left">Judges</th>
                                        <th className="p-2 text-left">Status</th>
                                        <th className="p-2 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {themes.map((theme) => (
                                        <tr key={theme.id} className="border-b hover:bg-muted/50">
                                            <td className="p-2">
                                                <div className="font-medium">{theme.name}</div>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant="outline">{theme.category.name}</Badge>
                                            </td>
                                            <td className="p-2">
                                                <div className="max-w-xs truncate" title={theme.description}>
                                                    {theme.description}
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant="secondary">{theme.presentations_count}</Badge>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant="secondary">{theme.assigned_judges_count}</Badge>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant={theme.is_active ? 'default' : 'secondary'}>
                                                    {theme.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </td>
                                            <td className="p-2">
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" onClick={() => handleEdit(theme)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handlePrintReport(theme.id)}
                                                        title="View PDF Report"
                                                    >
                                                        <Printer className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => handleDelete(theme.id)}>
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
                            <DialogTitle>{editingTheme ? 'Edit Theme' : 'Add New Theme'}</DialogTitle>
                            <DialogDescription>
                                {editingTheme ? 'Update theme information and settings.' : 'Add a new theme for presentations.'}
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="name">Theme Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Enter theme name"
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="category_id">Category *</Label>
                                    <Select value={data.category_id} onValueChange={(value) => setData('category_id', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories?.map((category) => (
                                                <SelectItem key={category.id} value={category.id.toString()}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category_id && <p className="text-sm text-destructive">{errors.category_id}</p>}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter theme description"
                                    rows={3}
                                />
                                {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded"
                                />
                                <Label htmlFor="is_active">Active Theme</Label>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setIsAddDialogOpen(false);
                                        setEditingTheme(null);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {editingTheme ? 'Update Theme' : 'Add Theme'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
}
