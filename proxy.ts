import {NextRequest, NextResponse} from "next/server";

const oldHost = "ninjas4744.vercel.app";
const newHost = "davinci4744.com";

export function proxy(request: NextRequest) {
    const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();

    if (host === oldHost) {
        const destination = request.nextUrl.clone();
        destination.protocol = "https:";
        destination.host = newHost;

        return NextResponse.redirect(destination, 308);
    }

    return NextResponse.next();
}

export const config = {
    matcher: "/:path*",
};