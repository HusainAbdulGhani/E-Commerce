<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureUserIsSeller
{
    public function handle(Request $request, Closure $next)
    {
        if (! $request->user() || ! in_array($request->user()->role, ['seller', 'admin'])) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden. Seller access required.',
            ], 403);
        }

        return $next($request);
    }
}
