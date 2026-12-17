<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class StoreController extends Controller
{
    public function index(): View
    {
        $products = Product::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $categoriesCount = $products->pluck('category')->unique()->count();

        return view('home', [
            'products' => $products->map(fn (Product $product) => $product->toFrontendArray())->values(),
            'productCount' => $products->count(),
            'categoriesCount' => $categoriesCount,
        ]);
    }

    public function products(Request $request): JsonResponse
    {
        $query = Product::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id');

        if ($request->filled('category') && $request->string('category')->toString() !== 'semua') {
            $query->where('category', $request->string('category')->toString());
        }

        if ($request->filled('q')) {
            $keyword = $request->string('q')->toString();
            $query->where(function ($builder) use ($keyword) {
                $builder->where('name', 'like', "%{$keyword}%")
                    ->orWhere('name_en', 'like', "%{$keyword}%")
                    ->orWhere('description', 'like', "%{$keyword}%")
                    ->orWhere('description_en', 'like', "%{$keyword}%");
            });
        }

        $products = $query->get()->map(fn (Product $product) => $product->toFrontendArray())->values();

        return response()->json([
            'data' => $products,
        ]);
    }
}
