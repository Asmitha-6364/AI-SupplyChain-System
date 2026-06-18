def recommend_shipping(delay_prob):

    if delay_prob > 0.8:
        return "Same Day"

    elif delay_prob > 0.6:
        return "First Class"

    elif delay_prob > 0.4:
        return "Second Class"

    return "Standard Class"


def risk_level(delay_prob):

    if delay_prob > 0.8:
        return "HIGH"

    elif delay_prob > 0.5:
        return "MEDIUM"

    return "LOW"