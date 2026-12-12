"""Read-only business-function demo; not an MCP transport/auth implementation.

Only synthetic data is used. A real adapter must supply principal_id from its
trusted authenticated context, never from arguments selected by the model.
Run: python3 mcp_readonly_demo.py
"""

NOTES = [
    {"id": "n1", "owner": "u1", "title": "Docker ARM"},
    {"id": "n2", "owner": "u2", "title": "Docker backup"},
]


def search_notes(principal_id, query, limit=5):
    if not principal_id:
        raise PermissionError("Authentication required")
    if not isinstance(query, str) or not 1 <= len(query.strip()) <= 120:
        raise ValueError("Query must contain 1 to 120 characters")
    if type(limit) is not int or not 1 <= limit <= 10:
        raise ValueError("Limit must be between 1 and 10")
    term = query.strip().casefold()
    return [
        {"id": note["id"], "title": note["title"]}
        for note in NOTES
        if note["owner"] == principal_id
        and term in note["title"].casefold()
    ][:limit]


if __name__ == "__main__":
    assert search_notes("u1", "docker") == [{"id": "n1", "title": "Docker ARM"}]
    assert search_notes("u2", "docker") == [{"id": "n2", "title": "Docker backup"}]
    assert search_notes("u3", "docker") == []
    for args, expected in [
        ((None, "docker"), PermissionError),
        (("u1", ""), ValueError),
        (("u1", "docker", 11), ValueError),
        (("u1", "docker", True), ValueError),
    ]:
        try:
            search_notes(*args)
        except expected:
            continue
        raise AssertionError(f"Expected {expected.__name__}")
    print("Read-only demo: scope and input checks passed on synthetic data.")
