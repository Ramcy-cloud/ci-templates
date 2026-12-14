"""Projet jouet du canari : verifie que python-ci.yml transmet bien ses entrees."""

import os


def test_entree_env_transmise():
    assert os.environ.get("CANARI") == "1", (
        "L'entree « env » de python-ci.yml n'a pas ete transmise au job."
    )


def test_le_canari_tourne():
    assert True
