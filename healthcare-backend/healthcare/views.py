from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework.decorators import (
    api_view,
    permission_classes,
    authentication_classes
)
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework.authentication import TokenAuthentication

from .models import Patient, Doctor, Appointment

from .serializers import (
    PatientSerializer,
    DoctorSerializer,
    AppointmentSerializer,
    DoctorListSerializer
)


# --------------------------------
# Patient Registration API
# --------------------------------

@api_view(['POST'])
@permission_classes([AllowAny])
def patient_register(request):

    serializer = PatientSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Patient registered successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# --------------------------------
# Patient Login API
# --------------------------------

@api_view(['POST'])
@permission_classes([AllowAny])
def patient_login(request):

    email = request.data.get('email')
    password = request.data.get('password')

    if not email or not password:
        return Response(
            {"message": "Email and password are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user_obj = User.objects.get(email__iexact=email)

    except User.DoesNotExist:
        return Response(
            {"message": "Invalid email or password"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    user = authenticate(
        request,
        username=user_obj.username,
        password=password
    )

    if user is not None:

        try:
            patient = Patient.objects.get(user=user)

        except Patient.DoesNotExist:
            return Response(
                {"message": "Patient profile not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Login successful",
                "token": token.key,
                "username": user.username,
                "patient_id": patient.id
            },
            status=status.HTTP_200_OK
        )

    return Response(
        {"message": "Invalid email or password"},
        status=status.HTTP_401_UNAUTHORIZED
    )


# --------------------------------
# Doctor Registration API
# --------------------------------

@api_view(['POST'])
@permission_classes([AllowAny])
def doctor_register(request):

    serializer = DoctorSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Doctor registered successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# --------------------------------
# Doctor Login API
# --------------------------------

@api_view(['POST'])
@permission_classes([AllowAny])
def doctor_login(request):

    email = request.data.get('email')
    password = request.data.get('password')

    if not email or not password:
        return Response(
            {"message": "Email and password are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        user_obj = User.objects.get(email__iexact=email)

    except User.DoesNotExist:
        return Response(
            {"message": "Invalid email or password"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    user = authenticate(
        request,
        username=user_obj.username,
        password=password
    )

    if user is not None:

        try:
            doctor = Doctor.objects.get(user=user)

        except Doctor.DoesNotExist:
            return Response(
                {"message": "Doctor profile not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Doctor login successful",
            "token": token.key,
            "username": user.username,
            "doctor_id": doctor.id
        }, status=status.HTTP_200_OK)

    return Response(
        {"message": "Invalid email or password"},
        status=status.HTTP_401_UNAUTHORIZED
    )


# --------------------------------
# Appointment Booking API
# --------------------------------

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def appointment_api(request):

    if request.method == 'GET':

        appointments = Appointment.objects.all()

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    serializer = AppointmentSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save()

        return Response(
            {"message": "Appointment booked successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# --------------------------------
# Patient Appointment History API
# --------------------------------

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def patient_appointment_history(request):

    try:
        patient = Patient.objects.get(user=request.user)

        appointments = Appointment.objects.filter(
            patient=patient
        ).select_related(
            'doctor__user'
        ).order_by('-id')

        data = []

        for appointment in appointments:

            doctor_data = None

            if appointment.doctor:
                doctor_data = {
                    "id": appointment.doctor.id,
                    "name": appointment.doctor.user.username,
                    "email": appointment.doctor.user.email,
                    "mobile": appointment.doctor.mobile,
                    "specialization": appointment.doctor.specialization
                }

            data.append({
                "id": appointment.id,
                "doctor": doctor_data,
                "problem": appointment.problem,
                "days": appointment.days,
                "start_time": str(appointment.start_time),
                "end_time": str(appointment.end_time),
                "status": appointment.status
            })

        return Response(
            data,
            status=status.HTTP_200_OK
        )

    except Patient.DoesNotExist:

        return Response(
            {"message": "Patient profile not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# --------------------------------
# Cancel Appointment API
# --------------------------------

@api_view(['PATCH'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def cancel_appointment(request, appointment_id):

    try:
        patient = Patient.objects.get(user=request.user)

        appointment = Appointment.objects.get(
            id=appointment_id,
            patient=patient
        )

        if appointment.status == "Cancelled":
            return Response(
                {"message": "Appointment is already cancelled"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if appointment.status != "Pending":
            return Response(
                {"message": "Only pending appointments can be cancelled"},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.status = "Cancelled"
        appointment.save()

        return Response(
            {"message": "Appointment cancelled successfully"},
            status=status.HTTP_200_OK
        )

    except Patient.DoesNotExist:
        return Response(
            {"message": "Patient profile not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    except Appointment.DoesNotExist:
        return Response(
            {"message": "Appointment not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# --------------------------------
# Doctor List API
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def doctor_list(request):

    doctors = Doctor.objects.select_related('user').all()

    serializer = DoctorListSerializer(
        doctors,
        many=True
    )

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )


# --------------------------------
# Doctor Appointment List API
# --------------------------------

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def doctor_appointment_list(request):

    try:
        doctor = Doctor.objects.get(user=request.user)

        appointments = Appointment.objects.filter(
            doctor=doctor
        ).select_related('patient__user')

        data = []

        for appointment in appointments:
            data.append({
                "id": appointment.id,
                "patientName": appointment.patient.user.username,
                "problem": appointment.problem,
                "days": appointment.days,
                "startTime": str(appointment.start_time),
                "endTime": str(appointment.end_time),
                "status": appointment.status
            })

        return Response(data, status=status.HTTP_200_OK)

    except Doctor.DoesNotExist:
        return Response(
            {"message": "Doctor profile not found"},
            status=status.HTTP_404_NOT_FOUND
        )


# --------------------------------
# Update Appointment Status API
# --------------------------------

@api_view(['PATCH'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def update_appointment_status(request, appointment_id):

    try:
        doctor = Doctor.objects.get(user=request.user)

        appointment = Appointment.objects.get(
            id=appointment_id,
            doctor=doctor
        )

        new_status = request.data.get("status")

        if new_status not in ["Accepted", "Rejected"]:
            return Response(
                {"message": "Invalid status"},
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.status = new_status
        appointment.save()

        return Response({
            "message": "Appointment status updated successfully",
            "status": appointment.status
        }, status=status.HTTP_200_OK)

    except Doctor.DoesNotExist:
        return Response(
            {"message": "Doctor profile not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    except Appointment.DoesNotExist:
        return Response(
            {"message": "Appointment not found"},
            status=status.HTTP_404_NOT_FOUND
        )