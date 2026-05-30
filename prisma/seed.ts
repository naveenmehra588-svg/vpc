import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const user = await prisma.user.upsert({ where: { email: "parent@vetpetcare.test" }, update: {}, create: { email: "parent@vetpetcare.test", name: "Demo Pet Parent", role: "CUSTOMER", referralCode: "MILO100" } });
  const vetUser = await prisma.user.upsert({ where: { email: "vet@vetpetcare.test" }, update: {}, create: { email: "vet@vetpetcare.test", name: "Dr. Aanya Mehta", role: "VET" } });
  const pet = await prisma.pet.create({ data: { userId: user.id, name: "Milo", species: "Dog", breed: "Golden Retriever", birthday: new Date("2021-06-12") } });
  const vet = await prisma.veterinarian.upsert({ where: { licenseNumber: "VPC-KA-1001" }, update: {}, create: { userId: vetUser.id, licenseNumber: "VPC-KA-1001", specialties: ["Dermatology", "Emergency Care"], bio: "Compassionate small animal veterinarian with 10+ years of telehealth experience.", approvalStatus: "APPROVED", consultationFee: 399 } });
  const food = await prisma.category.upsert({ where: { slug: "pet-food" }, update: {}, create: { name: "Pet Food", slug: "pet-food" } });
  await prisma.product.upsert({ where: { slug: "healthy-paws-grain-free" }, update: {}, create: { categoryId: food.id, name: "Healthy Paws Grain-Free Food", slug: "healthy-paws-grain-free", description: "Vet-approved grain-free daily nutrition.", price: 129900, compareAtPrice: 159900, inventory: 500, tags: ["best-seller", "dog"] } });
  await prisma.appointment.create({ data: { userId: user.id, petId: pet.id, veterinarianId: vet.id, mode: "VIDEO", symptoms: "Itchy skin and recurring redness", status: "CONFIRMED", startsAt: new Date(Date.now() + 86400000) } });
  await prisma.blog.upsert({ where: { slug: "vaccination-calendar" }, update: {}, create: { title: "A practical vaccination calendar for puppies and kittens", slug: "vaccination-calendar", excerpt: "Core vaccine planning for new pet parents.", content: "Vaccination schedules vary by pet, age, and local risk. Consult a veterinarian.", author: "VetPetCare Medical Team", published: true, publishedAt: new Date() } });
}
main().finally(() => prisma.$disconnect());
