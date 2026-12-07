
// معاملات تكلفة الإقامة حسب المستوى
const accommodationMultipliers = {
  economy: 0.75,
  standard: 1,
  luxury: 1.8,
}

// تقريب المبالغ إلى منزلتين عشريتين
function roundMoney(value) {
  return Math.round(value * 100) / 100
}

// حساب تكلفة الرحلة
export function calculateTripBudget({
  destination,
  days,
  travelers,
  budget,
  accommodation,
}) {

  // التحقق من صحة البيانات
  if (
    !destination ||
    !Number.isFinite(destination.dailyCost) ||
    destination.dailyCost <= 0 ||
    !Number.isInteger(days) ||
    days < 3 ||
    days > 15 ||
    !Number.isInteger(travelers) ||
    travelers < 1 ||
    travelers > 10 ||
    !Number.isFinite(budget) ||
    budget < 100 ||
    budget > 100000 ||
    !Object.hasOwn(
      accommodationMultipliers,
      accommodation
    )
  ) {
    return null
  }

  // التكلفة الأساسية للرحلة
  const baseCost =
    destination.dailyCost * days * travelers

  // معامل مستوى الإقامة
  const multiplier =
    accommodationMultipliers[accommodation]

  // توزيع تكاليف الرحلة
  const accommodationCost = roundMoney(
    baseCost * 0.4 * multiplier
  )

  const foodCost = roundMoney(
    baseCost * 0.25
  )

  const transportCost = roundMoney(
    baseCost * 0.15
  )

  const activitiesCost = roundMoney(
    baseCost * 0.2
  )

  // التكلفة الإجمالية
  const total = roundMoney(
    accommodationCost +
    foodCost +
    transportCost +
    activitiesCost
  )

  // الفرق بين الميزانية والتكلفة
  const remainingBudget = roundMoney(
    budget - total
  )

  // التكلفة لكل مسافر
  const costPerTraveler = roundMoney(
    total / travelers
  )

  // التكلفة اليومية لكل مسافر
  const dailyCostPerTraveler = roundMoney(
    total / travelers / days
  )

  // إعادة جميع نتائج الحساب
  return {
    baseCost,

    accommodationCost,
    foodCost,
    transportCost,
    activitiesCost,

    total,
    remainingBudget,

    costPerTraveler,
    dailyCostPerTraveler,

    isWithinBudget: total <= budget,

    budgetUsage: roundMoney(
      (total / budget) * 100
    ),

    breakdown: [
      {
        id: 'accommodation',
        label: 'الإقامة',
        amount: accommodationCost,
        color: '#14B8A6',
      },
      {
        id: 'food',
        label: 'الطعام',
        amount: foodCost,
        color: '#E9B872',
      },
      {
        id: 'transport',
        label: 'التنقل',
        amount: transportCost,
        color: '#60A5FA',
      },
      {
        id: 'activities',
        label: 'الأنشطة',
        amount: activitiesCost,
        color: '#A78BFA',
      },
    ],
  }
}

// تنسيق المبالغ بالدولار
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount)
}
