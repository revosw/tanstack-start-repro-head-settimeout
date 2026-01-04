import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/somescript.js')({
    server: {
        handlers: {
            GET: () => {
                return new Response()
            }
        }
    }
})
