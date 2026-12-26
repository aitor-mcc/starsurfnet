package starsurfnet.archive.repositories;
import starsurfnet.archive.models.ArchiveFile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArchiveFileRepository extends JpaRepository<ArchiveFile, Long> {
}
