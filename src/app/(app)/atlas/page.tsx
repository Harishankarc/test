'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Expand } from "lucide-react";
import React, { useState, useMemo } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStates, useDistricts, useMandals, usePanchayats, usePipelines, useMarkers } from "@/hooks/use-location-data";
import { PipelineMap } from "@/components/atlas/pipeline-map";
import { Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AtlasPage() {
    const [selectedState, setSelectedState] = useState<string | null>(null);
    const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
    const [selectedMandal, setSelectedMandal] = useState<string | null>(null);
    const [selectedPanchayat, setSelectedPanchayat] = useState<{ id: string; name: string } | null>(null);
    const router = useRouter();

    const { data: states, isLoading: isLoadingStates } = useStates();
    const { data: districts, isLoading: isLoadingDistricts } = useDistricts(selectedState);
    const { data: mandals, isLoading: isLoadingMandals } = useMandals(selectedState, selectedDistrict);
    const { data: panchayats, isLoading: isLoadingPanchayats } = usePanchayats(selectedState, selectedDistrict, selectedMandal);
    
    const { data: pipelines, isLoading: isLoadingPipelines } = usePipelines(selectedState, selectedDistrict, selectedMandal, selectedPanchayat?.id);
    const { data: markers, isLoading: isLoadingMarkers } = useMarkers(selectedState, selectedDistrict, selectedMandal, selectedPanchayat?.id);

    const isLoadingAssets = isLoadingPipelines || isLoadingMarkers;
    
    const panchayatName = useMemo(() => {
        if (!selectedPanchayat) return '';
        const stateName = states?.find(s => s.id === selectedState)?.name || '';
        return `${selectedPanchayat.name}, ${stateName}`;
    }, [selectedPanchayat, states, selectedState]);

    const handleStateChange = (stateId: string) => {
        setSelectedState(stateId);
        setSelectedDistrict(null);
        setSelectedMandal(null);
        setSelectedPanchayat(null);
    };

    const handleDistrictChange = (districtId: string) => {
        setSelectedDistrict(districtId);
        setSelectedMandal(null);
        setSelectedPanchayat(null);
    };

    const handleMandalChange = (mandalId: string) => {
        setSelectedMandal(mandalId);
        setSelectedPanchayat(null);
    };

    const handlePanchayatChange = (panchayatId: string) => {
        const panchayat = panchayats?.find(p => p.id === panchayatId);
        if (panchayat) {
            setSelectedPanchayat({ id: panchayat.id, name: panchayat.name });
            if (typeof window !== 'undefined') {
                localStorage.setItem('lastSelectedLocation', JSON.stringify({
                    state: selectedState,
                    district: selectedDistrict,
                    mandal: selectedMandal,
                    panchayatId: panchayat.id,
                    panchayatName: panchayat.name
                }));
            }
        }
    };
    
    const canViewMap = selectedState && selectedDistrict && selectedMandal && selectedPanchayat;

    return (
        <Card className="h-full w-full flex flex-col">
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-6 w-6 text-primary" />
                        Atlas Assistant
                    </CardTitle>
                    <CardDescription>
                        Select your location step-by-step to view the water pipeline simulation map.
                    </CardDescription>
                </div>
                 {canViewMap && (
                    <Button asChild variant="outline">
                        <Link href={`/map?state=${selectedState}&district=${selectedDistrict}&mandal=${selectedMandal}&panchayatId=${selectedPanchayat.id}&panchayatName=${selectedPanchayat.name}`}>
                            <Expand className="mr-2 h-4 w-4" />
                            View Fullscreen
                        </Link>
                    </Button>
                )}
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 border rounded-lg bg-muted/50">
                    <Select onValueChange={handleStateChange} value={selectedState || undefined} disabled={isLoadingStates}>
                        <SelectTrigger><SelectValue placeholder={isLoadingStates ? "Loading States..." : "1. Select State"} /></SelectTrigger>
                        <SelectContent>
                            {states?.map(state => <SelectItem key={state.id} value={state.id}>{state.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select onValueChange={handleDistrictChange} value={selectedDistrict || undefined} disabled={!selectedState || isLoadingDistricts}>
                        <SelectTrigger><SelectValue placeholder={isLoadingDistricts ? "Loading..." : "2. Select District"} /></SelectTrigger>
                        <SelectContent>
                            {districts?.map(district => <SelectItem key={district.id} value={district.id}>{district.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select onValueChange={handleMandalChange} value={selectedMandal || undefined} disabled={!selectedDistrict || isLoadingMandals}>
                        <SelectTrigger><SelectValue placeholder={isLoadingMandals ? "Loading..." : "3. Select Mandal/Block"} /></SelectTrigger>
                        <SelectContent>
                            {mandals?.map(mandal => <SelectItem key={mandal.id} value={mandal.id}>{mandal.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select onValueChange={handlePanchayatChange} value={selectedPanchayat?.id || undefined} disabled={!selectedMandal || isLoadingPanchayats}>
                        <SelectTrigger><SelectValue placeholder={isLoadingPanchayats ? "Loading..." : "4. Select Panchayat"} /></SelectTrigger>
                        <SelectContent>
                            {panchayats?.map(panchayat => <SelectItem key={panchayat.id} value={panchayat.id}>{panchayat.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex-1 rounded-lg overflow-hidden border">
                    {selectedPanchayat ? (
                        <>
                            {isLoadingAssets ? (
                                 <div className="h-full w-full bg-muted flex items-center justify-center">
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                    <p className="ml-4">Loading map for {selectedPanchayat.name}...</p>
                                </div>
                            ) : (
                                pipelines && pipelines.length > 0 && markers ? (
                                    <PipelineMap pipelines={pipelines} markers={markers} panchayatName={panchayatName} />
                                ) : (
                                    <div className="h-full w-full bg-muted flex items-center justify-center">
                                        <p className="text-muted-foreground">No simulation data is available for {selectedPanchayat.name}.</p>
                                    </div>
                                )
                            )}
                        </>
                    ) : (
                        <div className="h-full w-full bg-muted flex items-center justify-center">
                            <p className="text-muted-foreground">Please complete all selections to view the map.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
