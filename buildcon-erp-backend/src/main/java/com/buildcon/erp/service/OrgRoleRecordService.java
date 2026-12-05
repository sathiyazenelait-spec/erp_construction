package com.buildcon.erp.service;

import com.buildcon.erp.model.OrgRoleRecord;
import com.buildcon.erp.repository.OrgRoleRecordRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class OrgRoleRecordService {

    @Autowired
    private OrgRoleRecordRepository repo;

    private static final ObjectMapper MAPPER = new ObjectMapper();

    /**
     * Load a typed JSON object stored per org/role/module/recordKey from MySQL,
     * seeding via supplier if not yet present in MySQL.
     */
    public Map<String, Object> getOrSeedMap(Long orgId, String roleKey, String moduleKey, String recordKey,
                                            java.util.function.Supplier<Map<String, Object>> seedSupplier) {
        Optional<OrgRoleRecord> existing = repo.findFirstByOrganizationIdAndRoleKeyAndModuleKeyAndRecordKey(
                orgId, roleKey, moduleKey, recordKey);
        if (existing.isPresent()) {
            try {
                return MAPPER.readValue(existing.get().getPayloadJson(), new TypeReference<Map<String, Object>>() {});
            } catch (Exception ignored) {}
        }
        Map<String, Object> initial = seedSupplier.get();
        if (orgId != null && orgId != 1L) {
            return zeroOutMap(initial);
        }
        saveMap(orgId, null, null, roleKey, moduleKey, recordKey, initial);
        return initial;
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> zeroOutMap(Map<String, Object> source) {
        Map<String, Object> out = new LinkedHashMap<>();
        if (source == null) return out;
        for (Map.Entry<String, Object> entry : source.entrySet()) {
            Object val = entry.getValue();
            if (val instanceof Integer || val instanceof Long) {
                out.put(entry.getKey(), 0);
            } else if (val instanceof Double || val instanceof Float || val instanceof Number) {
                out.put(entry.getKey(), 0.0);
            } else if (val instanceof List<?>) {
                out.put(entry.getKey(), new ArrayList<>());
            } else if (val instanceof Map<?, ?>) {
                out.put(entry.getKey(), zeroOutMap((Map<String, Object>) val));
            } else {
                out.put(entry.getKey(), val);
            }
        }
        return out;
    }

    public void saveMap(Long orgId, Long projectId, String projectName,
                        String roleKey, String moduleKey, String recordKey, Map<String, Object> data) {
        try {
            String json = MAPPER.writeValueAsString(data);
            Optional<OrgRoleRecord> existing = repo.findFirstByOrganizationIdAndRoleKeyAndModuleKeyAndRecordKey(
                    orgId, roleKey, moduleKey, recordKey);
            OrgRoleRecord rec = existing.orElseGet(() ->
                    new OrgRoleRecord(orgId, projectId, projectName, roleKey, moduleKey, recordKey, json));
            rec.setPayloadJson(json);
            if (projectId != null) rec.setProjectId(projectId);
            if (projectName != null) rec.setProjectName(projectName);
            repo.save(rec);
        } catch (Exception e) {
            throw new RuntimeException("Failed to persist role module record: " + e.getMessage(), e);
        }
    }

    public List<Map<String, Object>> getOrSeedList(Long orgId, String roleKey, String moduleKey,
                                                   java.util.function.Supplier<List<Map<String, Object>>> seedSupplier) {
        List<OrgRoleRecord> rows = repo.findByOrganizationIdAndRoleKeyAndModuleKey(orgId, roleKey, moduleKey);
        if (rows.isEmpty() && seedSupplier != null && orgId != null && orgId == 1L) {
            List<Map<String, Object>> seeded = seedSupplier.get();
            for (int i = 0; i < seeded.size(); i++) {
                Map<String, Object> item = new LinkedHashMap<>(seeded.get(i));
                String recKey = item.containsKey("id") ? String.valueOf(item.get("id")) : (moduleKey + "-" + (i + 1));
                Long pid = parseLong(item.get("projectId"));
                String pname = item.get("projectName") != null ? String.valueOf(item.get("projectName"))
                        : (item.get("project") != null ? String.valueOf(item.get("project")) : null);
                saveMap(orgId, pid, pname, roleKey, moduleKey, recKey, item);
            }
            rows = repo.findByOrganizationIdAndRoleKeyAndModuleKey(orgId, roleKey, moduleKey);
        }
        List<Map<String, Object>> result = new ArrayList<>();
        for (OrgRoleRecord r : rows) {
            try {
                Map<String, Object> m = MAPPER.readValue(r.getPayloadJson(), new TypeReference<Map<String, Object>>() {});
                m.put("_dbId", r.getId());
                result.add(m);
            } catch (Exception ignored) {}
        }
        return result;
    }

    public List<Map<String, Object>> getListByProject(Long orgId, String roleKey, String moduleKey,
                                                      Long projectId, String projectName,
                                                      java.util.function.Supplier<List<Map<String, Object>>> seedSupplier) {
        List<Map<String, Object>> all = getOrSeedList(orgId, roleKey, moduleKey, seedSupplier);
        if ((projectId == null) && (projectName == null || projectName.isBlank() || "All Projects".equalsIgnoreCase(projectName))) {
            return all;
        }
        List<Map<String, Object>> filtered = new ArrayList<>();
        for (Map<String, Object> item : all) {
            Long itemPid = parseLong(item.get("projectId"));
            String itemPname = item.get("projectName") != null ? String.valueOf(item.get("projectName"))
                    : (item.get("project") != null ? String.valueOf(item.get("project")) : "");
            boolean matchId = projectId != null && itemPid != null && projectId.equals(itemPid);
            boolean matchName = projectName != null && !projectName.isBlank()
                    && itemPname.equalsIgnoreCase(projectName.trim());
            if (matchId || matchName) {
                filtered.add(item);
            }
        }
        return filtered;
    }

    public Map<String, Object> addListItem(Long orgId, Long projectId, String projectName,
                                           String roleKey, String moduleKey, String recordKey, Map<String, Object> item) {
        saveMap(orgId, projectId, projectName, roleKey, moduleKey, recordKey, item);
        return item;
    }

    public Optional<OrgRoleRecord> findByRoleModuleAndKey(String roleKey, String moduleKey, String recordKey) {
        return repo.findFirstByRoleKeyAndModuleKeyAndRecordKey(roleKey, moduleKey, recordKey);
    }

    public Map<String, Object> parsePayload(OrgRoleRecord r) {
        try {
            return MAPPER.readValue(r.getPayloadJson(), new TypeReference<Map<String, Object>>() {});
        } catch (Exception e) {
            return new HashMap<>();
        }
    }

    private Long parseLong(Object val) {
        if (val == null) return null;
        try {
            return Long.parseLong(String.valueOf(val));
        } catch (Exception e) {
            return null;
        }
    }
}
