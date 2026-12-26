  const fetchReceipt = useCallback(async () => {
    if (!id) {
      // B6 修复 R1：loading 初值 true，id 缺失早退也必须落定，否则整页永久 PageLoading
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [receipt, paramRes, rnRes, stdRes] = await Promise.all([
        receiptsGetReceipt(id),
        inspectionDictionaryListParameters({ page: 1, pageSize: 1000 }),
        reportNamesListReportNames({ page: 1, pageSize: 200 }),
        inspectionDictionaryListStandards({ page: 1, pageSize: 500 }),
      ]);
      setReceipt(receipt);
      setParameters(paramRes.items ?? []);
      setReportNames(rnRes.items ?? []);
      setStandards(stdRes.items ?? []);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "加载失败");
    } finally {
      setLoading(false);
    }
  }, [id]);