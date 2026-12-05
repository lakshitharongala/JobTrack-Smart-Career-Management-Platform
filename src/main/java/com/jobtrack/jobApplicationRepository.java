
package com.jobtrack;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface jobApplicationRepository extends JpaRepository<jobApplication, Long> {

    List<jobApplication> findByUserId(Long userId);

}
