export async function enqueueMedicineReminder(payload: { userId: string; petId: string; medicine: string; remindAt: Date }) { return { job: "medicine-reminder", payload }; }
export async function enqueuePetBirthdayReminder(payload: { userId: string; petId: string; birthday: Date }) { return { job: "pet-birthday-reminder", payload }; }
