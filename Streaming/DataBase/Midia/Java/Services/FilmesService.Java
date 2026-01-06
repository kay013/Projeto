package com.example.plataforma.services;

import com.example.plataforma.models.Filme;
import com.example.plataforma.repositories.FilmeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FilmeService {

    private final FilmeRepository repo;

    public FilmeService(FilmeRepository repo) {
        this.repo = repo;
    }

    public List<Filme> listarTodos() {
        return repo.findAll();
    }

    public Filme salvar(Filme filme) {
        return repo.save(filme);
    }
}
