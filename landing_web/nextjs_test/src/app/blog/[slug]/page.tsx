import React from 'react';

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}
export default async function BlogPage({ params }: PageProps) {
    const { slug } = await params;

    return (
        <div>
            <p className="text-2xl font-bold">Blog Page: {slug}</p>
        </div>
    );
}

