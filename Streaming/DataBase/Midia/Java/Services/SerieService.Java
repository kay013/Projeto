package com.example.plataforma.services;

import com.example.plataforma.models.Serie;
import com.example.plataforma.repositories.SerieRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SerieService {

    private final SerieRepository repo;

    public SerieService(SerieRepository repo) {
        this.repo = repo;
    }

    public List<Serie> listarTodos() {
        return repo.findAll();
    }

    public Serie salvar(Serie serie) {
        return repo.save(serie);
    }
}
