from app.services.scoring import higher_is_better, lower_is_better, range_score
from app.services.scoring import score_grammar, score_overall


def test_grammar_zero_mistakes_is_100():
    assert score_grammar(0, 100)["score"] == 100


def test_overall_without_grammar_uses_two_criteria():
    f, v = {"score": 50}, {"score": 80}
    assert score_overall(f, v)["based_on"] == ["fluency", "vocabulary"]

def test_range_inside():
    assert range_score(130, low=110, high=160, floor=60, ceil=220) == 100


def test_range_outside_is_lower():
    assert range_score(60, low=110, high=160, floor=60, ceil=220) == 0


def test_lower_is_better_midpoint():
    assert lower_is_better(5, good=2, bad=8) == 50


def test_higher_is_better_caps_at_100():
    assert higher_is_better(0.95, bad=0.55, good=0.85) == 100