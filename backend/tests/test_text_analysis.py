from app.services.text_analysis import analyze_text, count_fillers, mattr, tokenize


def test_elongated_um_is_counted():
    result = count_fillers("umm I like it")
    assert result["breakdown"]["um"] == 1
    assert result["breakdown"]["like"] == 1


def test_um_inside_word_is_not_a_filler():
    # "umbrella" ke andar "um" hai, par wo filler nahi
    assert count_fillers("I bought an umbrella")["total"] == 0


def test_empty_text():
    assert analyze_text("")["word_count"] == 0


def test_mattr_short_text_falls_back_to_ttr():
    tokens = tokenize("one two three")
    assert mattr(tokens) == 1.0

    