import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard, messages } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { MessageSquare, Package, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Messages',
    },
];

interface Message {
    id: number;
    subject: string;
    message: string;
    read_at: string | null;
    created_at: string;
    sender: {
        id: number;
        name: string;
    };
    receiver: {
        id: number;
        name: string;
    };
    lost_item?: {
        id: number;
        title: string;
    };
    found_item?: {
        id: number;
        title: string;
    };
}

interface MessagesIndexProps {
    messages: {
        data: Message[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function MessagesIndex({ messages }: MessagesIndexProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Messages" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Messages</h1>
                        <p className="text-muted-foreground mt-1">
                            Communicate with other users about lost and found items
                        </p>
                    </div>
                </div>

                {messages.data.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No messages</h3>
                            <p className="text-muted-foreground">
                                You haven't received or sent any messages yet.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="space-y-4">
                            {messages.data.map((message) => (
                                <Link key={message.id} href={messages.show({ message: message.id }).url}>
                                    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                        <CardContent className="pt-6">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <User className="h-4 w-4 text-muted-foreground" />
                                                        <span className="font-medium">
                                                            {message.sender.name}
                                                        </span>
                                                        {!message.read_at && (
                                                            <Badge variant="default" className="ml-2">New</Badge>
                                                        )}
                                                    </div>
                                                    <h3 className="font-semibold mb-1">{message.subject}</h3>
                                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                                        {message.message}
                                                    </p>
                                                    {(message.lost_item || message.found_item) && (
                                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                            <Package className="h-3 w-3" />
                                                            <span>
                                                                {message.lost_item?.title || message.found_item?.title}
                                                            </span>
                                                        </div>
                                                    )}
                                                    <p className="text-xs text-muted-foreground mt-2">
                                                        {new Date(message.created_at).toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination */}
                        {messages.last_page > 1 && (
                            <div className="flex items-center justify-center gap-2">
                                <Button variant="outline" disabled={messages.current_page === 1}>
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {messages.current_page} of {messages.last_page}
                                </span>
                                <Button variant="outline" disabled={messages.current_page === messages.last_page}>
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
