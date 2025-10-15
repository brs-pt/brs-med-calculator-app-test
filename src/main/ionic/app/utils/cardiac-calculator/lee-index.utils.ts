const LEE_RISK_MAP: { [key: number]: number } = {
    0: 0.4,
    1: 0.9,
    2: 6.6,
};

export function calculateLeeScore(
    {
        isHighRiskSurgery,
        hasHistoryOfIschemicHeartDisease,
        hasHistoryOfCongestiveHeartFailure,
        hasHistoryOfCerebrovascularDisease,
        isUsingInsulin,
        hasPreoperativeCreatinineGreaterThan2
    }: any
): number {
    return [
        isHighRiskSurgery,
        hasHistoryOfIschemicHeartDisease,
        hasHistoryOfCongestiveHeartFailure,
        hasHistoryOfCerebrovascularDisease,
        isUsingInsulin,
        hasPreoperativeCreatinineGreaterThan2
    ].filter(Boolean).length;
}

export function calculateLeeRiskPercentage(leeScore: number): number {
    return leeScore >= 3 ? 11 : LEE_RISK_MAP[leeScore];
}