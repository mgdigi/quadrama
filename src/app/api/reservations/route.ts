import { NextRequest, NextResponse } from 'next/server';
import { ReservationService } from '../../../services/reservationService';
import { requireAuth } from '../../../middlewares/auth';

// POST - Créer une réservation
export async function POST(req: NextRequest) {
    try {
        const authResult = await requireAuth()(req);
        if (authResult instanceof NextResponse) {
            return authResult;
        }
        const { user } = authResult;

        const body = await req.json();
        const reservation = await ReservationService.createReservation(user.id, body);

        return NextResponse.json({
            success: true,
            message: 'Réservation créée avec succès',
            data: reservation
        }, { status: 201 });

    } catch (error: any) {
        console.error('Erreur lors de la création de la réservation:', error);

        return NextResponse.json({
            success: false,
            error: error.message || 'Erreur lors de la création de la réservation'
        }, { status: 400 });
    }
}

// GET - Récupérer les réservations selon le rôle
export async function GET(req: NextRequest) {
    try {
        const authResult = await requireAuth()(req);
        if (authResult instanceof NextResponse) {
            return authResult;
        }
        const { user } = authResult;

        const { searchParams } = new URL(req.url);
        const type = searchParams.get('type'); // 'client' ou 'owner'

        let reservations;
        if (type === 'client') {
            reservations = await ReservationService.getClientReservations(user.id);
        } else if (type === 'owner') {
            reservations = await ReservationService.getOwnerReservations(user.id);
        } else {
            return NextResponse.json({
                success: false,
                error: 'Type de réservation non spécifié'
            }, { status: 400 });
        }

        return NextResponse.json({
            success: true,
            data: reservations,
            count: reservations.length
        });

    } catch (error: any) {
        console.error('Erreur lors de la récupération des réservations:', error);

        return NextResponse.json({
            success: false,
            error: error.message || 'Erreur lors de la récupération des réservations'
        }, { status: 500 });
    }
}