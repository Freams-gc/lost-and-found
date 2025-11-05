import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { messages } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Package, User, Send } from 'lucide-react';
import { useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Messages',
        href: messages.index().url,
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
        email: string;
    };
    receiver: {
        id: number;
        name: string;
        email: string;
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

interface MessagesShowProps {
    message: Message;
    auth: {
        user: {
            id: number;
        };
    };
}

export default function MessagesShow({ message, auth }: MessagesShowProps) {
    const isReceiver = auth.user.id === message.receiver.id;
    const otherUser = isReceiver ? message.sender : message.receiver;

    useEffect(() => {
        // Mark as read if receiver is viewing
        if (isReceiver && !message.read_at) {
            router.post(`/messages/${message.id}/mark-read`, {}, {
                preserveScroll: true,
            });
        }
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={message.subject} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-4">
                    <Link href={messages.index().url}>
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold">{message.subject}</h1>
                        <p className="text-muted-foreground mt-1">
                            {isReceiver ? 'From' : 'To'}: {otherUser.name}
                        </p>
                    </div>
                    <Link href={messages.index({ query: { conversation_with: otherUser.id } }).url}>
                        <Button>
                            <Send className="mr-2 h-4 w-4" />
                            Reply
                        </Button>
                    </Link>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <User className="h-5 w-5 text-muted-foreground" />
                                        <CardTitle>{otherUser.name}</CardTitle>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        {new Date(message.created_at).toLocaleString()}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-wrap">{message.message}</p>
                            </CardContent>
                        </Card>

                        {(message.lost_item || message.found_item) && (
                            <Card className="mt-6">
                                <CardHeader>
                                    <CardTitle>Related Item</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-2">
                                        <Package className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">
                                            {message.lost_item?.title || message.found_item?.title}
                                        </span>
                                    </div>
                                    <div className="mt-4">
                                        <Link
                                            href={
                                                message.lost_item
                                                    ? `/lost-items/${message.lost_item.id}`
                                                    : `/found-items/${message.found_item!.id}`
                                            }
                                        >
                                            <Button variant="outline" size="sm">
                                                View Item
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Name</p>
                                    <p className="mt-1">{otherUser.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                                    <p className="mt-1">{otherUser.email}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
