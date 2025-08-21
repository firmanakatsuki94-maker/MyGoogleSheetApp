self.addEventListener('fetch', function(event) {
    const allowedUrl = 'https://docs.google.com/spreadsheets/d/1x3MZMBQJm8RlMggQDDRrYuyXeWSNlRVNYdGePoieZro/edit?usp=sharing';
    if (!event.request.url.startsWith(allowedUrl)) {
        event.respondWith(
            new Response('Navigation blocked', { status: 403, statusText: 'Forbidden' })
        );
    }
});
