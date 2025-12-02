import { Head, useForm } from '@inertiajs/react';
import { Award, Building2, LoaderCircle, Shield, Star, Users } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <Head title="11th Division Research Congress - Login" />

            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="w-full max-w-md">
                    {/* Enhanced Header Section */}
                    <div className="mb-8 text-center">
                        {/* Partnership Logos */}
                        <div className="mb-6 flex justify-center gap-4">
                            <div className="flex items-center gap-3">
                                <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-12 w-auto" />
                                <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-12 w-auto" />
                            </div>
                        </div>

                        {/* <h1 className="mb-2 text-2xl font-bold text-gray-900">11th DIVISION RESEARCH CONGRESS</h1> */}
                        <p className="text-sm text-gray-600">Tabulation and Scoring System</p>

                        {/* Partnership Badge */}
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2">
                            <Star className="h-4 w-4 text-blue-600" />
                            <span className="text-xs font-medium text-gray-700">Official Partnership</span>
                        </div>

                        <div className="mt-4 flex justify-center gap-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                                <Users className="mr-1 h-3 w-3" />
                                Admin
                            </Badge>
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                                <Shield className="mr-1 h-3 w-3" />
                                Judge
                            </Badge>
                            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                                <Award className="mr-1 h-3 w-3" />
                                Guest
                            </Badge>
                        </div>
                    </div>

                    {/* Enhanced Login Card */}
                    <Card className="border-0 bg-white/90 shadow-xl backdrop-blur-sm">
                        <CardHeader className="text-center">
                            <CardTitle className="text-lg">Access Your Account</CardTitle>
                            <CardDescription>Enter your credentials to access the research congress system</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-6" onSubmit={submit}>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Email Address
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="Enter your email address"
                                        className="h-11"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-medium">
                                            Password
                                        </Label>
                                        {/* {canResetPassword && (
                                            <TextLink
                                                href={route('password.request')}
                                                className="text-xs text-blue-600 hover:text-blue-800"
                                                tabIndex={5}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )} */}
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Enter your password"
                                        className="h-11"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                {/* <div className="flex items-center space-x-3">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        checked={data.remember}
                                        onClick={() => setData('remember', !data.remember)}
                                        tabIndex={3}
                                    />
                                    <Label htmlFor="remember" className="text-sm">
                                        Remember me for 30 days
                                    </Label>
                                </div> */}

                                <Button
                                    type="submit"
                                    className="h-11 w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg hover:from-blue-700 hover:to-indigo-700"
                                    tabIndex={4}
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <>
                                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                            Signing in...
                                        </>
                                    ) : (
                                        'Sign In'
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Status Message */}
                    {status && (
                        <div className="mt-4 rounded-lg bg-green-50 p-4 text-center">
                            <p className="text-sm font-medium text-green-800">{status}</p>
                        </div>
                    )}

                    {/* Enhanced Footer */}
                    <div className="mt-8 space-y-3 text-center">
                        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                            <Building2 className="h-3 w-3" />
                            <span>Powered by eulap Digital Corporation</span>
                        </div>
                        <p className="text-xs text-gray-500">© 2025 11th Division Research Congress. All rights reserved.</p>
                        <p className="text-xs text-gray-400">Department of Education • eulap Digital Corporation Partnership</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
