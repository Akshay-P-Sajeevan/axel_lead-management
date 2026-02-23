<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreLeadRequest;
use App\Http\Requests\UpdateLeadRequest;
use App\Models\Lead;
use App\Services\LeadService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeadController extends Controller
{
    public function __construct(
        private LeadService $leadService
    ) {}

    public function index(Request $request)
    {
        $this->authorize('viewAny', Lead::class);

        $result = $this->leadService->getPaginatedLeads($request, 10);

        return Inertia::render('Leads/Index', [
            'leads' => $result['leads'],
            'filters' => $result['filters'],
            'statusOptions' => $this->leadService->getStatusOptions(),
        ]);
    }

    public function filter(Request $request)
    {
        $this->authorize('viewAny', Lead::class);

        $this->leadService->storeFilters($request);

        return redirect()->route('leads.index');
    }

    public function create()
    {
        $this->authorize('create', Lead::class);

        return Inertia::render('Leads/Create', [
            'statusOptions' => $this->leadService->getStatusOptions(),
        ]);
    }

    public function store(StoreLeadRequest $request)
    {
        $this->authorize('create', Lead::class);

        $this->leadService->createOrUpdate($request->validated());

        return redirect()->route('leads.index')->with('success', 'Lead created successfully.');
    }

    public function show(Lead $lead)
    {
        $this->authorize('view', $lead);
        return redirect()->route('leads.edit', $lead);
    }

    public function edit(Lead $lead)
    {
        $this->authorize('update', $lead);

        return Inertia::render('Leads/Edit', [
            'lead' => $this->leadService->getLeadForEdit($lead),
            'statusOptions' => $this->leadService->getStatusOptions(),
        ]);
    }

    public function update(UpdateLeadRequest $request, Lead $lead)
    {
        $this->authorize('update', $lead);

        $this->leadService->createOrUpdate($request->validated(), $lead);

        return redirect()->route('leads.index')->with('success', 'Lead updated successfully.');
    }

    public function destroy(Lead $lead)
    {
        $this->authorize('delete', $lead);

        $this->leadService->delete($lead);

        return redirect()->route('leads.index')->with('success', 'Lead deleted successfully.');
    }
}
