import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { index as lostItemsIndex } from '@/routes/lost-items';
import { index as foundItemsIndex } from '@/routes/found-items';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Search, PlusCircle, MessageSquare, Bell, Package } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

interface DashboardProps {
    stats: {
        lost_items_count: number;
        found_items_count: number;
        claims_count: number;
        unread_notifications: number;
    };
}

export default function Dashboard({ stats }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - Lost and Found System" />
            <div className="flex h-full flex-1 flex-col gap-8 overflow-x-auto rounded-xl p-6">
                {/* Header with gradient */}
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            Lost and Found System
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Busitema University Faculty of Science Education
                        </p>
                    </div>
                </div>

                {/* Stats Cards with modern design */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="p-6 border-2 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 bg-gradient-to-br from-background to-orange-50/50 dark:to-orange-950/20">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Lost Items</p>
                                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{stats.lost_items_count}</p>
                            </div>
                            <div className="h-12 w-12 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                                <Package className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6 border-2 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 bg-gradient-to-br from-background to-green-50/50 dark:to-green-950/20">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Found Items</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.found_items_count}</p>
                            </div>
                            <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                                <Search className="h-6 w-6 text-green-600 dark:text-green-400" />
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6 border-2 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 bg-gradient-to-br from-background to-blue-50/50 dark:to-blue-950/20">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">My Claims</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.claims_count}</p>
                            </div>
                            <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                                <MessageSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6 border-2 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 bg-gradient-to-br from-background to-purple-50/50 dark:to-purple-950/20">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Notifications</p>
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.unread_notifications}</p>
                            </div>
                            <div className="h-12 w-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                                <Bell className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Quick Actions with improved design */}
                <Card className="p-8 border-2 bg-gradient-to-br from-background to-muted/20">
                    <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Quick Actions
                    </h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Link href={lostItemsIndex()} prefetch>
                            <Button variant="outline" className="w-full justify-start h-auto p-4 border-2 hover:border-primary hover:bg-primary/5 hover:shadow-md transition-all duration-300 group">
                                <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center mr-3 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                    <Search className="h-5 w-5 text-orange-600 dark:text-orange-400 group-hover:text-white" />
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold">Browse Lost Items</div>
                                    <div className="text-xs text-muted-foreground">View all lost items</div>
                                </div>
                            </Button>
                        </Link>
                        <Link href={foundItemsIndex()} prefetch>
                            <Button variant="outline" className="w-full justify-start h-auto p-4 border-2 hover:border-primary hover:bg-primary/5 hover:shadow-md transition-all duration-300 group">
                                <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center mr-3 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                    <Search className="h-5 w-5 text-green-600 dark:text-green-400 group-hover:text-white" />
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold">Browse Found Items</div>
                                    <div className="text-xs text-muted-foreground">View all found items</div>
                                </div>
                            </Button>
                        </Link>
                        <Link href="/report" prefetch>
                            <Button variant="outline" className="w-full justify-start h-auto p-4 border-2 hover:border-primary hover:bg-primary/5 hover:shadow-md transition-all duration-300 group">
                                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-500 to-green-500 flex items-center justify-center mr-3 group-hover:from-orange-600 group-hover:to-green-600 transition-colors">
                                    <PlusCircle className="h-5 w-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold">Report Item</div>
                                    <div className="text-xs text-muted-foreground">Lost or Found</div>
                                </div>
                            </Button>
                        </Link>
                    </div>
                </Card>

                {/* System Info with modern card */}
                <Card className="p-8 border-2 bg-gradient-to-br from-primary/5 via-background to-primary/5">
                    <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        Welcome to the Lost and Found System
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-base">
                        This system helps students and staff at Busitema University Faculty of Science Education
                        to report and reclaim lost items efficiently. You can browse lost and found items,
                        submit claims, and communicate with other users through the messaging system.
                    </p>
                </Card>
            </div>
        </AppLayout>
    );
}