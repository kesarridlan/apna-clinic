# Simple storage for appointments
appointments = []

while True:
    print("\n==============================")
    print("   HOSPITAL APPOINTMENT SYSTEM")
    print("==============================")
    print("1. I am a Patient")
    print("2. I am a Doctor")
    print("3. Exit")

    role = input("Select your role (1-3): ")

    # ---------------- PATIENT MENU ----------------
    if role == "1":
        print("\n--- PATIENT MENU ---")
        print("1. Book an Appointment")
        print("2. View My Booking")

        patient_choice = input("Enter choice (1-2): ")

        if patient_choice == "1":
            patient_name = input("Enter your name: ")
            doctor_name = input("Enter doctor name: ")
            time_slot = input("Enter time slot (e.g., 10 AM): ")

            # Check if doctor is already busy at this time
            is_busy = False
            for app in appointments:
                if (
                    app["doctor"] == doctor_name
                    and app["time"] == time_slot
                    and app["status"] == "Booked"
                ):
                    is_busy = True
                    break

            if is_busy:
                print(
                    f" Dr. {doctor_name} is already booked at {time_slot}!"
                )
            else:
                appointments.append(
                    {
                        "patient": patient_name,
                        "doctor": doctor_name,
                        "time": time_slot,
                        "status": "Booked",
                    }
                )
                print(" Appointment booked successfully!")

        elif patient_choice == "2":
            my_name = input("Enter your name to check bookings: ")
            found = False
            print(f"\n--- Bookings for {my_name} ---")
            for app in appointments:
                if app["patient"] == my_name:
                    print(
                        f"Doctor: {app['doctor']} | Time: {app['time']} | Status: {app['status']}"
                    )
                    found = True
            if not found:
                print("No appointments found under your name.")

    # ---------------- DOCTOR MENU ----------------
    elif role == "2":
        doc_name = input("\nEnter your name (Dr. ___): ")

        print(f"\n--- WELCOME DR. {doc_name} ---")
        print("1. View Today's Schedule")
        print("2. Cancel a Patient's Slot")

        doctor_choice = input("Enter choice (1-2): ")

        if doctor_choice == "1":
            print(f"\n--- Schedule for Dr. {doc_name} ---")
            found = False
            for app in appointments:
                if app["doctor"] == doc_name:
                    print(
                        f"Patient: {app['patient']} | Time: {app['time']} | Status: {app['status']}"
                    )
                    found = True
            if not found:
                print("You have no appointments scheduled.")

        elif doctor_choice == "2":
            cancel_time = input("Enter the time slot to cancel (e.g., 10 AM): ")
            found = False
            for app in appointments:
                if app["doctor"] == doc_name and app["time"] == cancel_time:
                    app["status"] = "Cancelled by Doctor"
                    print(f"Appointment at {cancel_time} cancelled.")
                    found = True
                    break
            if not found:
                print("No matching appointment found to cancel.")

    # ---------------- EXIT ----------------
    elif role == "3":
        print("Exiting system. Goodbye!")
        break

    else:
        print(" Invalid selection! Choose 1, 2, or 3.")