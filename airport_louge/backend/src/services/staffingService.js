/**
 * Core rule-based staffing logic as described in the requirements.
 *
 * Rules (per hour):
 * - 1 staff handles 25 guests.
 * - If predicted_guests > 200, add a 10% buffer.
 * - Minimum of 3 staff at all times.
 *
 * required_staff = ceil(predicted_guests / 25)
 * if predicted_guests > 200:
 *   required_staff = ceil(required_staff * 1.10)
 * required_staff >= 3
 */
function computeStaffingPlanRuleBased(forecast) {
  const STAFF_PER_GUESTS = 25;
  const PEAK_THRESHOLD = 200;
  const PEAK_BUFFER_MULTIPLIER = 1.1;
  const MIN_STAFF = 3;

  return forecast.map(entry => {
    const guests = entry.predicted_guests;

    let requiredStaff = Math.ceil(guests / STAFF_PER_GUESTS);

    if (guests > PEAK_THRESHOLD) {
      requiredStaff = Math.ceil(requiredStaff * PEAK_BUFFER_MULTIPLIER);
    }

    if (requiredStaff < MIN_STAFF) {
      requiredStaff = MIN_STAFF;
    }

    return {
      timestamp: entry.timestamp,
      predicted_guests: guests,
      recommended_staff: requiredStaff
    };
  });
}

/**
 * Optional: integer-programming style optimization.
 *
 * Here the objective "minimise total staff-hours" under
 * per-hour constraints:
 *  - staff[h] * 25 >= predicted_guests[h]
 *  - staff[h] >= 3
 *
 * Due to the separable nature of these constraints, the optimal solution
 * is equivalent to the rule-based method on an hour-by-hour basis.
 * This function is implemented explicitly to reflect the IP formulation.
 */
function computeStaffingPlanIntegerProgramming(forecast) {
  const STAFF_PER_GUESTS = 25;
  const MIN_STAFF = 3;

  return forecast.map(entry => {
    const guests = entry.predicted_guests;

    // Minimal integer staff per hour satisfying the constraints.
    const lowerBound = Math.ceil(guests / STAFF_PER_GUESTS);
    const staff = Math.max(lowerBound, MIN_STAFF);

    return {
      timestamp: entry.timestamp,
      predicted_guests: guests,
      recommended_staff: staff
    };
  });
}

/**
 * Computes both the rule-based and integer-programming style staffing
 * recommendations, plus simple summary statistics useful for the
 * frontend and reporting.
 */
function buildStaffingResponse(forecast) {
  const ruleBasedPlan = computeStaffingPlanRuleBased(forecast);
  const ipPlan = computeStaffingPlanIntegerProgramming(forecast);

  const maxForecast = forecast.reduce(
    (max, item) =>
      item.predicted_guests > max.predicted_guests ? item : max,
    forecast[0]
  );

  const totalGuests = forecast.reduce(
    (sum, item) => sum + item.predicted_guests,
    0
  );

  const avgGuests = forecast.length ? totalGuests / forecast.length : 0;

  const totalStaffHoursRuleBased = ruleBasedPlan.reduce(
    (sum, item) => sum + item.recommended_staff,
    0
  );

  const totalStaffHoursIP = ipPlan.reduce(
    (sum, item) => sum + item.recommended_staff,
    0
  );

  return {
    forecast,
    ruleBasedPlan,
    integerProgrammingPlan: ipPlan,
    summary: {
      currentHourForecast: forecast[0]?.predicted_guests ?? null,
      maxForecastedCrowd: maxForecast.predicted_guests,
      maxForecastedTimestamp: maxForecast.timestamp,
      averageCrowd: avgGuests,
      totalStaffHoursRuleBased,
      totalStaffHoursIntegerProgramming: totalStaffHoursIP
    }
  };
}

module.exports = {
  computeStaffingPlanRuleBased,
  computeStaffingPlanIntegerProgramming,
  buildStaffingResponse
};

