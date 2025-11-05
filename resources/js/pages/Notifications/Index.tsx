import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard, lostItems, foundItems, claims } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Bell, CheckCircle, MessageSquare, Package, FileText } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Notifications',
    },
];

interface Notification {
    id: number;
    type: string;
    title: string;
    message: string;
    read_at: string | null;
    created_at: string;
    lost_item?: {
        id: number;
        title: string;
    };
    found_item?: {
        id: number;
        title: string;
    };
    claim?: {
        id: number;
    };
}

interface NotificationsIndexProps {
    notifications: {
        data: Notification[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

const getNotificationIcon = (type: string) => {
    switch (type) {
        case 'claim':
            return <FileText className="h-5 w-5" />;
        case 'message':
            return <MessageSquare className="h-5 w-5" />;
        case 'claim_updated':
            return <CheckCircle className="h-5 w-5" />;
        default:
            return <Bell className="h-5 w-5" />;
    }
};

export default function NotificationsIndex({ notifications }: NotificationsIndexProps) {
    const handleMarkAsRead = (notificationId: number) => {
        router.post(`/notifications/${notificationId}/mark-read`, {}, {
            preserveScroll: true,
        });
    };

    const handleMarkAllAsRead = () => {
        router.post('/notifications/mark-all-read', {}, {
            preserveScroll: true,
        });
    };

    const unreadCount = notifications.data.filter(n => !n.read_at).length;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Notifications" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Notifications</h1>
                        <p className="text-muted-foreground mt-1">
                            Stay updated with your lost and found items
                        </p>
                    </div>
                    {unreadCount > 0 && (
                        <Button onClick={handleMarkAllAsRead} variant="outline">
                            Mark All as Read
                        </Button>
                    )}
                </div>

                {notifications.data.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <Bell className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                            <p className="text-muted-foreground">
                                You're all caught up! You'll see notifications here when there are updates.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="space-y-4">
                            {notifications.data.map((notification) => (
                                <Card
                                    key={notification.id}
                                    className={`hover:shadow-lg transition-shadow ${
                                        !notification.read_at ? 'border-l-4 border-l-primary' : ''
                                    }`}
                                >
                                    <CardContent className="pt-6">
                                        <div className="flex items-start gap-4">
                                            <div className="mt-1">
                                                {getNotificationIcon(notification.type)}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold">{notification.title}</h3>
                                                    {!notification.read_at && (
                                                        <Badge variant="default" className="text-xs">New</Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-2">
                                                    {notification.message}
                                                </p>
                                                {(notification.lost_item || notification.found_item) && (
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                                        <Package className="h-3 w-3" />
                                                        <span>
                                                            {notification.lost_item?.title || notification.found_item?.title}
                                                        </span>
                                                    </div>
                                                )}
                                                <div className="flex items-center justify-between mt-3">
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(notification.created_at).toLocaleString()}
                                                    </span>
                                                    <div className="flex gap-2">
                                                        {notification.lost_item && (
                                                            <Link href={lostItems.show({ lost_item: notification.lost_item.id }).url}>
                                                                <Button variant="outline" size="sm">
                                                                    View Item
                                                                </Button>
                                                            </Link>
                                                        )}
                                                        {notification.found_item && (
                                                            <Link href={foundItems.show({ found_item: notification.found_item.id }).url}>
                                                                <Button variant="outline" size="sm">
                                                                    View Item
                                                                </Button>
                                                            </Link>
                                                        )}
                                                        {notification.claim && (
                                                            <Link href={claims.show({ claim: notification.claim.id }).url}>
                                                                <Button variant="outline" size="sm">
                                                                    View Claim
                                                                </Button>
                                                            </Link>
                                                        )}
                                                        {!notification.read_at && (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => handleMarkAsRead(notification.id)}
                                                            >
                                                                Mark as Read
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Pagination */}
                        {notifications.last_page > 1 && (
                            <div className="flex items-center justify-center gap-2">
                                <Button variant="outline" disabled={notifications.current_page === 1}>
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {notifications.current_page} of {notifications.last_page}
                                </span>
                                <Button variant="outline" disabled={notifications.current_page === notifications.last_page}>
                                    Next
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
