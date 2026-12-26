package starsurfnet.archive.controllers;
import java.util.List;
import starsurfnet.archive.repositories.ArchiveFileRepository;
import starsurfnet.archive.models.ArchiveFile;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://127.0.0.1:3000/")
@RestController
class ArchiveFileController {
    private final ArchiveFileRepository repository;

    public ArchiveFileController(ArchiveFileRepository repository){
        this.repository = repository;
    }

    @GetMapping
    List <ArchiveFile> all(){
        return repository.findAll();
    }
}
