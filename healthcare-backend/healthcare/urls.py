from django.urls import path
from . import views

urlpatterns = [
    # Patient APIs
    path('patient/register/', views.patient_register),
    path('patient/login/', views.patient_login),
    path(
        'patient/appointments/',
        views.patient_appointment_history
    ),

    # Doctor APIs
    path('doctor/register/', views.doctor_register),
    path('doctor/login/', views.doctor_login),
    path('doctors/', views.doctor_list),

    # Appointment API
    path('appointments/', views.appointment_api),
    path(
    'appointments/<int:appointment_id>/cancel/',
    views.cancel_appointment
),
path('doctor/appointments/', views.doctor_appointment_list),
path(
    'doctor/appointments/<int:appointment_id>/status/',
    views.update_appointment_status
),
]