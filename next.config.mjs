async rewrites() {
  return {
    beforeFiles: [
      {
        source: '/list/:path*',
        destination: 'https://weddinginvitelik.vercel.app/list/:path*',
      },
    ],
  };
},
