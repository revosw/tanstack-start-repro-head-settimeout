import { createFileRoute } from '@tanstack/react-router';
import { createReadStream } from "node:fs";

export const Route = createFileRoute('/sitemap.xml')({
    server: {
        handlers: {
            GET: () => {
                // Create a Node.js readable stream
				const nodeStream = createReadStream("./src/sitemap.xml");

				// Convert to Web ReadableStream
				const webStream = new ReadableStream({
					start(controller) {
						nodeStream.on("data", (chunk) => {
							controller.enqueue(chunk);
						});

						nodeStream.on("end", () => {
							controller.close();
						});

						nodeStream.on("error", (error) => {
							controller.error(error);
						});
					},
				});

				return new Response(webStream, {
					headers: {
						"Content-Type": "application/xml",
						"Content-Disposition": 'attachment; filename="sitemap.xml"',
					},
				});
            }
        }
    }
})
