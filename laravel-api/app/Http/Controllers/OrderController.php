<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'items'              => 'required|array|min:1',
            'items.*.product_id' => 'required|string',
            'items.*.quantity'   => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($request) {
            $totalAmount = 0;
            $orderItems  = [];

            foreach ($request->items as $item) {
                $product = Product::find($item['product_id']);

                if (! $product) {
                    abort(422, "Product {$item['product_id']} not found");
                }
                if ($product->stock < $item['quantity']) {
                    abort(422, "Insufficient stock for product {$product->name}");
                }

                $subtotal     = $product->price * $item['quantity'];
                $totalAmount += $subtotal;

                $product->decrement('stock', $item['quantity']);

                $orderItems[] = [
                    'product_id' => $product->id,
                    'quantity'   => $item['quantity'],
                    'unit_price' => $product->price,
                ];
            }

            $order = Order::create([
                'user_id'      => $request->user()->id,
                'status'       => 'pending',
                'total_amount' => $totalAmount,
            ]);

            foreach ($orderItems as $item) {
                $order->orderItems()->create($item);
            }

            return response()->json([
                'success' => true,
                'data'    => $order->load('orderItems.product'),
                'message' => 'Order created',
            ], 201);
        });
    }

    public function index(Request $request)
    {
        $orders = Order::with('orderItems.product')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['success' => true, 'data' => $orders, 'message' => 'Orders retrieved']);
    }

    public function show(Request $request, string $id)
    {
        $order = Order::with('orderItems.product')->find($id);

        if (! $order) {
            return response()->json(['success' => false, 'message' => 'Order not found'], 404);
        }
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Forbidden'], 403);
        }

        return response()->json(['success' => true, 'data' => $order, 'message' => 'Order retrieved']);
    }

    public function adminIndex()
    {
        $orders = Order::with('orderItems.product', 'user')->latest()->paginate(15);

        return response()->json(['success' => true, 'data' => $orders, 'message' => 'All orders retrieved']);
    }

    public function updateStatus(Request $request, string $id)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled',
        ]);

        $order = Order::findOrFail($id);
        $order->update(['status' => $request->status]);

        return response()->json(['success' => true, 'data' => $order, 'message' => 'Order status updated']);
    }
}
