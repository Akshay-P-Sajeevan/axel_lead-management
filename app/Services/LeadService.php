<?php

namespace App\Services;

use App\Enums\LeadStatus;
use App\Models\Lead;
use Illuminate\Http\Request;

class LeadService
{
    public function getPaginatedLeads(Request $request, int $perPage = 10): array
    {
        $search = $request->session()->get('leads.search');
        $status = $request->session()->get('leads.status');
        $sortDirection = $request->session()->get('leads.sort_direction', 'desc');
        if (! in_array($sortDirection, ['asc', 'desc'])) {
            $sortDirection = 'desc';
        }

        $query = Lead::query();

        if ($search !== null && $search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($status !== null && $status !== '' && in_array($status, LeadStatus::values())) {
            $query->where('status', $status);
        }

        $query->orderBy('created_at', $sortDirection);
        $leads = $query->paginate($perPage)->withPath(route('leads.index'));

        $filters = [
            'search' => $search ?? '',
            'status' => $status ?? '',
            'sort_direction' => $sortDirection,
        ];

        return ['leads' => $leads, 'filters' => $filters];
    }

    public function storeFilters(Request $request): void
    {
        $request->session()->put('leads.search', $request->input('search', ''));
        $request->session()->put('leads.status', $request->input('status', ''));
        $request->session()->put('leads.sort_direction', $request->input('sort_direction', 'desc'));
    }

    public function getStatusOptions(): array
    {
        return array_map(
            fn (LeadStatus $s) => ['value' => $s->value, 'label' => $s->label()],
            LeadStatus::cases()
        );
    }

    public function createOrUpdate(array $data, ?Lead $lead = null): Lead
    {
        if ($lead === null) {
            return Lead::create($data);
        }
        $lead->update($data);
        return $lead;
    }

    public function delete(Lead $lead): void
    {
        $lead->delete();
    }

    public function getLeadForEdit(Lead $lead): array
    {
        return [
            'id' => $lead->id,
            'name' => $lead->name,
            'email' => $lead->email,
            'phone' => $lead->phone,
            'status' => $lead->status->value,
        ];
    }
}
